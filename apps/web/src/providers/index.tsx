import type { PropsWithChildren } from "react";

import type { State } from "wagmi";

import { ConvexClientProvider } from "./convex";
import { Web3Provider } from "./web3";

export const ProviderTree = ({
  children,
  initialState,
}: PropsWithChildren<{ initialState?: State }>) => {
  return (
    <ConvexClientProvider>
      <Web3Provider initialState={initialState}>{children}</Web3Provider>
    </ConvexClientProvider>
  );
};
