"use client";

import { Button } from "@kora/ui/components/button";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
} from "@kora/ui/components/sidebar";
import { SidebarRightIcon } from "@kora/ui/icons";

export const OpenButton = () => {
  const { isMobile, setOpenMobile, open, setOpen } = useSidebar();

  if (open) return null;
  return (
    <SidebarGroup className="absolute right-1/2 bottom-4 translate-x-1/2">
      <SidebarMenu className="flex items-center justify-center">
        <SidebarMenuItem>
          <Button
            className="size-10 justify-self-end rounded-xl hover:bg-sidebar-accent hover:text-sidebar-accent-foreground [&>svg]:size-5"
            onClick={() => {
              if (isMobile) {
                setOpenMobile(true);
              } else {
                setOpen(true);
              }
            }}
            size="icon"
            variant="link"
          >
            <SidebarRightIcon
              className="size-5 text-sidebar-accent-foreground"
              strokeWidth={2.5}
            />
          </Button>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
};
