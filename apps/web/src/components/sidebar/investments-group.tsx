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
import { ActivityIcon, PlusSquareIcon } from "@kora/ui/icons";
import { cn } from "@kora/ui/lib/utils";

const investmentsGroupItems = [
  {
    href: "/dashboard/strategies",
    icon: ActivityIcon,
    id: "my-strategies",
    title: "My Strategies",
  },
  {
    href: "/dashboard/create-strategy",
    icon: PlusSquareIcon,
    id: "new-strategy",
    title: "New Strategy",
  },
] as const;

export const InvestmentsGroup = () => {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Investments</SidebarGroupLabel>
      <SidebarMenu>
        {investmentsGroupItems.map((item) => (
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
