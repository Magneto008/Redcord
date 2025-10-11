import { Hash } from "lucide-react";

type ChatWelcomeProps = {
  name: string;
  type: "channel" | "conversation";
};

const ChatWelcome = ({ name, type }: ChatWelcomeProps) => {
  return (
    <div className="mb-4 space-y-2 px-4">
      {type === "channel" && (
        <div className="size-19 rounded-full bg-zinc-500 dark:bg-zinc-700 flex items-center justify-center">
          <Hash className="size-12 text-white" />
        </div>
      )}
      <p className="text-xl md:text-3xl font-bold">
        {type === "channel" ? `Welcome to #${name}` : name}
      </p>
      <p className="text-zinc-600 dark:text-zinc-400 text-sm">
        {type === "channel"
          ? `This is the start of #${name} channel`
          : `This is the start of your conversation with ${name}`}
      </p>
    </div>
  );
};

export default ChatWelcome;
