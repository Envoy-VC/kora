import { fileURLToPath } from "node:url";

import createJiti from "jiti";

const jiti = createJiti(fileURLToPath(import.meta.url));

jiti("./src/env");

/** @type {import("next").NextConfig} */
const config = {
  typedRoutes: false,
};

export default config;
