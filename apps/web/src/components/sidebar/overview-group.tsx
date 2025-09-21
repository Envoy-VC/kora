"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@kora/ui/components/sidebar";
import { GraphIcon, ReceiptIcon } from "@kora/ui/icons";
import { cn } from "@kora/ui/lib/utils";

const overviewGroupItems = [
  {
    href: "/dashboard/portfolio",
    icon: GraphIcon,
    id: "portfolio",
    title: "Portfolio",
  },
  {
    href: "/dashboard/history",
    icon: ReceiptIcon,
    id: "history",
    title: "History",
  },
] as const;

export const OverviewGroup = () => {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Overview</SidebarGroupLabel>
      <SidebarMenu>
        {overviewGroupItems.map((item) => (
          <SidebarMenuItem className="py-[0px]" key={item.title}>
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
