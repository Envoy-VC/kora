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
import { SettingsIcon, UserIcon } from "@kora/ui/icons";
import { cn } from "@kora/ui/lib/utils";

const accountGroupItems = [
  {
    href: "/dashboard/profile",
    icon: UserIcon,
    id: "profile",
    title: "Profile",
  },
  {
    href: "/dashboard/settings",
    icon: SettingsIcon,
    id: "settings",
    title: "Settings",
  },
] as const;

export const AccountGroup = () => {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Account</SidebarGroupLabel>
      <SidebarMenu>
        {accountGroupItems.map((item) => (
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
