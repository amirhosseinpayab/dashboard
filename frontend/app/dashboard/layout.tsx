import Sidebar from "../components/Sidebar";
import MobileSidebar from "../components/MobileSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex h-screen overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <header className="md:hidden p-4 border-b flex items-center">
          <MobileSidebar />
          <h1 className="font-bold text-lg right-0 left-0 mx-auto">
            سامانه مدیریت انبار
          </h1>
        </header>

        <div className="p-6">{children}</div>
      </main>
    </section>
  );
}
