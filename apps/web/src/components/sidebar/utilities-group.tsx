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
import { PresentationChartIcon, SwapSquareIcon } from "@kora/ui/icons";
import { cn } from "@kora/ui/lib/utils";

const utilitiesGroup = [
  {
    href: "/dashboard/reports",
    icon: PresentationChartIcon,
    id: "reports",
    title: "Reports",
  },
  {
    href: "/dashboard/wrap-tokens",
    icon: SwapSquareIcon,
    id: "wrap-tokens",
    title: "Wrap Tokens",
  },
] as const;

export const UtilitiesGroup = () => {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Utilities</SidebarGroupLabel>
      <SidebarMenu>
        {utilitiesGroup.map((item) => (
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
