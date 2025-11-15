"use client";

import Link from "next/link";

import { Button } from "@kora/ui/components/button";
import {
  SidebarHeader as SidebarHeaderCore,
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
} from "@kora/ui/components/sidebar";
import { KoraLogo, SidebarLeftIcon } from "@kora/ui/icons";
import { cn } from "@kora/ui/lib/utils";

export const SidebarHeader = () => {
  const { open, setOpen, isMobile, setOpenMobile } = useSidebar();

  return (
    <SidebarHeaderCore className="pt-3!">
      <SidebarMenu>
        <SidebarMenuItem className="flex justify-between">
          <Link
            className={cn("flex h-10 items-center justify-start rounded-xl")}
            href="/"
          >
            <div
              className="group flex flex-row items-center gap-0 overflow-hidden"
              data-collapsible="icon"
              data-open={open}
            >
              <div className="mx-1 flex size-8 items-center justify-center">
                <KoraLogo
                  bodyColor="#fff"
                  className="size-8"
                  eyesColor="#000"
                />
              </div>
              <div className="px-2 font-comic text-3xl text-white uppercase group-data-[open=false]:invisible">
                Kora
              </div>
            </div>
          </Link>

          {open && (
            <Button
              className="justify-self-end"
              onClick={() => {
                if (isMobile) {
                  setOpenMobile(false);
                } else {
                  setOpen(false);
                }
              }}
              size="icon"
              variant="link"
            >
              <SidebarLeftIcon
                className="size-5 text-white"
                strokeWidth={2.5}
              />
            </Button>
          )}
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeaderCore>
  );
};
