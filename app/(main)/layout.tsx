import Sidebar from "@/components/navigation/Sidebar";

const MainLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-full">
      <div className="hidden md:flex h-full w-18 fixed flex-col z-30 inset-y-0 bg-gray-700">
        <Sidebar />
      </div>
      <main className="md:pl-18 h-full">{children}</main>
    </div>
  );
};

export default MainLayout;
