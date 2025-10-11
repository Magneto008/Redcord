import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "./ui/button";
import Sidebar from "./navigation/Sidebar";
import ServerSidebar from "./server/ServerSidebar";

const MobileToggle = ({ serverId }: { serverId: string }) => {
  return (
    <Sheet>
      <SheetTitle></SheetTitle>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 flex gap-0">
        <div className="flex w-full h-full">
          <div className="w-[72px]">
            <Sidebar />
          </div>
          <div className="flex-1">
            <ServerSidebar serverId={serverId} />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileToggle;
