"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@kora/ui/components/sidebar";
import { ChartSquareIcon } from "@kora/ui/icons";
import { cn } from "@kora/ui/lib/utils";

const mainGroupItems = [
  {
    href: "/dashboard",
    icon: ChartSquareIcon,
    id: "dashboard",
    title: "Dashboard",
  },
] as const;

export const MainGroup = () => {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      <SidebarMenu>
        {mainGroupItems.map((item) => (
          <SidebarMenuItem className="py-1" key={item.title}>
            <SidebarMenuButton
              asChild={true}
              className={cn(
                "",
                pathname === item.href ? "" : "bg-transparent text-neutral-300",
              )}
              size="lg"
              tooltip={item.title}
            >
              <Link
                className={cn("w-full rounded-full text-base")}
                href={item.href}
              >
                <item.icon strokeWidth={3} />
                <span className="font-medium">{item.title}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
};
