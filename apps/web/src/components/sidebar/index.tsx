import { Sidebar as SidebarCore } from "@kora/ui/components/sidebar";

import { SidebarHeader } from "./header";
import { MainGroup } from "./main-group";
import { OpenButton } from "./open-button";

export const Sidebar = () => {
  return (
    <SidebarCore
      className="mx-6 my-auto h-[calc(100%-48px)] overflow-clip px-1 py-0"
      collapsible="icon"
      variant="floating"
    >
      <SidebarHeader />
      <OpenButton />
      <MainGroup />
    </SidebarCore>
  );
};
