import { createEnv } from "@t3-oss/env-nextjs";
import { Schema } from "effect";

const ServerSchema = {
  NODE_ENV: Schema.standardSchemaV1(
    Schema.Literal("development", "test", "production"),
  ),
  SESSION_SECRET: Schema.standardSchemaV1(Schema.NonEmptyString),
};

const ClientSchema = {
  NEXT_PUBLIC_ALCHEMY_API_KEY: Schema.standardSchemaV1(Schema.NonEmptyString),
  NEXT_PUBLIC_REOWN_PROJECT_ID: Schema.standardSchemaV1(Schema.NonEmptyString),
};

export const env = createEnv({
  client: ClientSchema,
  emptyStringAsUndefined: true,
  experimental__runtimeEnv: {
    NEXT_PUBLIC_ALCHEMY_API_KEY: process.env.NEXT_PUBLIC_ALCHEMY_API_KEY,
    NEXT_PUBLIC_REOWN_PROJECT_ID: process.env.NEXT_PUBLIC_REOWN_PROJECT_ID,
  },
  server: ServerSchema,
  skipValidation: Boolean(process.env.SKIP_ENV_VALIDATION),
});
