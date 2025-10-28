import { getStaticAuth } from "@convex-dev/better-auth";
import { getToken as getTokenNextjs } from "@convex-dev/better-auth/nextjs";

import { createAuth } from "../../../../../packages/backend/src/auth";

export const getToken = () => {
  getStaticAuth(createAuth);
  return getTokenNextjs(createAuth);
};
