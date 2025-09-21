import type { Metadata } from "next";

import type { ReactNode } from "react";

import { SidebarProvider } from "@kora/ui/components/sidebar";

import { Sidebar } from "@/components";

export const metadata: Metadata = {
  title: "Dashboard",
};

const DashboardLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <div className="relative min-h-screen w-full">
      <SidebarProvider>
        <div className="grid-background absolute inset-0 z-0" />
        <Sidebar />
        <div className="z-[1] m-4 w-full md:m-8">{children}</div>
      </SidebarProvider>
    </div>
  );
};

export default DashboardLayout;
