import { Navbar } from "@/components/layout/navbar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col overflow-x-clip px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>
    </div>
  );
}
