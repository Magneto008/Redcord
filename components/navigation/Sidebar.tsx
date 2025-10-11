import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Action from "./Action";
import { ScrollArea } from "../ui/scroll-area";
import ServerIcon from "./ServerIcon";
import { ModeToggle } from "../mode-toggle";
import { UserButton } from "@clerk/nextjs";

const Sidebar = async () => {
  const profile = await currentProfile();
  if (!profile) {
    return redirect("/");
  }

  const servers = await db.server.findMany({
    where: {
      members: {
        some: {
          profileId: profile.id,
        },
      },
    },
  });

  return (
    <div className="space-y-4 flex flex-col items-center h-full text-primary w-full bg-[#E3E5E8] dark:bg-[#1E1F22] py-3">
      <Action />
      <hr className="h-0.4 w-10 mx-auto bg-zinc-900 dark:bg-zinc-700 rounded-md" />
      <ScrollArea className="flex-1 w-full">
        <div className="flex flex-col items-center space-y-3">
          {servers.map((server) => (
            <div key={server.id} className="mb-4">
              <ServerIcon
                id={server.id}
                imageUrl={server.imageUrl}
                name={server.name}
              />
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="flex pb-3 mt-auto items-center flex-col gap-y-4">
        <ModeToggle />
        <UserButton
          appearance={{
            elements: { avatarBox: "!size-10" },
          }}
        />
      </div>
    </div>
  );
};

export default Sidebar;
