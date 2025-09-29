import { redirect } from "next/navigation";
// import Separator from "./utils/Separator";
import { db } from "@/lib/db";
import { currentProfile } from "@/lib/current-profile";
// import { ChannelType } from "@prisma/client";
import ServerHeader from "./ServerHeader";

type ServerSidebarProps = {
  serverId: string;
};

const ServerSidebar = async ({ serverId }: ServerSidebarProps) => {
  const profile = await currentProfile();
  if (!profile) {
    return redirect("/");
  }

  const server = await db.server.findUnique({
    where: {
      id: serverId,
    },
    include: {
      channels: { orderBy: { createdAt: "asc" } },
      members: { include: { profile: true }, orderBy: { role: "asc" } },
    },
  });

  // const textChannels = server?.channels.filter(
  //   (channel) => channel.type === ChannelType.TEXT
  // );
  // const audioChannels = server?.channels.filter(
  //   (channel) => channel.type === ChannelType.AUDIO
  // );
  // const videoChannels = server?.channels.filter(
  //   (channel) => channel.type === ChannelType.VIDEO
  // );
  // const members = server?.members.filter(
  //   (member) => member.profileId !== profile.id
  // );

  if (!server) {
    return redirect("/");
  }

  const role = server.members.find(
    (member) => member.profileId === profile.id
  )?.role;

  return (
    <div className="flex flex-col text-primary h-full w-full bg-[#ededed] dark:bg-[#2B2D31]">
      <ServerHeader server={server} role={role} />
    </div>
  );
};

export default ServerSidebar;
