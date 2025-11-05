import Navbar from "@/components/custom/navbar";
import Sidebar from "@/components/custom/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { SavedVisualsProvider } from "@/contexts/SavedVisualsContext";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SavedVisualsProvider>
      <SidebarProvider className="flex h-screen color-primary-background">
        {/* Fixed Sidebar */}
        <div className="bg-white flex-shrink-0">
          <Sidebar />
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col flex-1 overflow-hidden mt-5">
          {/* Fixed Navbar */}
          <div className="flex-shrink-0 ">
            <Navbar />
          </div>

          {/* Scrollable Content */}
          <main className="flex-1 overflow-y-scroll h-full overflow-x-hidden">
            <div className="my-5 mx-2.5 rounded-lg">{children}</div>
          </main>
        </div>
      </SidebarProvider>
    </SavedVisualsProvider>
  );
}
