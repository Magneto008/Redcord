import { Server as HttpServer } from "http";
import { Server as ServerIO } from "socket.io";
import { NextApiRequest } from "next";
import { NextApiResponseServerIo } from "@/types";

export const config = {
  api: {
    bodyParser: false,
  },
};

const ioHandler = (req: NextApiRequest, res: NextApiResponseServerIo) => {
  if (process.env.VERCEL) {
    res.status(200).json({
      ok: false,
      message: "Socket.io is disabled on Vercel serverless; using polling fallback.",
    });
    return;
  }

  if (!res.socket.server.io) {
    const path = "/api/socket/io";
    const httpServer: HttpServer = res.socket.server as HttpServer;
    const io = new ServerIO(httpServer, {
      path: path,
      addTrailingSlash: false,
    });
    res.socket.server.io = io;
  }
  res.end();
};

export default ioHandler;
