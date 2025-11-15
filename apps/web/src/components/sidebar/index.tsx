import { Sidebar as SidebarCore } from "@kora/ui/components/sidebar";

import { AccountGroup } from "./account-group";
import { SidebarHeader } from "./header";
import { InvestmentsGroup } from "./investments-group";
import { MainGroup } from "./main-group";
import { OpenButton } from "./open-button";
import { OverviewGroup } from "./overview-group";
import { UtilitiesGroup } from "./utilities-group";

export const Sidebar = () => {
  return (
    <SidebarCore
      className="mx-6 my-auto h-[calc(100%-48px)] overflow-clip px-1 py-0"
      collapsible="icon"
      variant="floating"
    >
      <SidebarHeader />
      <MainGroup />
      <InvestmentsGroup />
      <OverviewGroup />
      <UtilitiesGroup />
      <AccountGroup />
      <OpenButton />
    </SidebarCore>
  );
};
