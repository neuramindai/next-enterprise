import { createEnv } from "@t3-oss/env-nextjs"
import { z } from "zod"

export const env = createEnv({
  server: {
    // Build-time environment variables
    ANALYZE: z
      .enum(["true", "false"])
      .optional()
      .transform((value) => value === "true"),

    // BigCommerce API credentials
    BIGCOMMERCE_STORE_HASH: z.string().default("your_store_hash"),
    BIGCOMMERCE_ACCESS_TOKEN: z.string().default("your_access_token"),
    BIGCOMMERCE_CLIENT_ID: z.string().default("your_client_id"),
    BIGCOMMERCE_CLIENT_SECRET: z.string().default("your_client_secret"),

    // RapidAPI credentials for StoreInsight
    RAPIDAPI_KEY: z.string().default("your_rapidapi_key"),
    RAPIDAPI_HOST: z.string().default("storeinsight.p.rapidapi.com"),

    // NextAuth configuration
    NEXTAUTH_URL: z.string().url().optional(),
    NEXTAUTH_SECRET: z.string().default("default_secret_for_build_only_change_in_production"),

    // Node environment
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  },
  client: {
    // Public environment variables (exposed to browser)
    NEXT_PUBLIC_APP_URL: z.string().url().optional(),
  },
  runtimeEnv: {
    ANALYZE: process.env.ANALYZE,
    BIGCOMMERCE_STORE_HASH: process.env.BIGCOMMERCE_STORE_HASH,
    BIGCOMMERCE_ACCESS_TOKEN: process.env.BIGCOMMERCE_ACCESS_TOKEN,
    BIGCOMMERCE_CLIENT_ID: process.env.BIGCOMMERCE_CLIENT_ID,
    BIGCOMMERCE_CLIENT_SECRET: process.env.BIGCOMMERCE_CLIENT_SECRET,
    RAPIDAPI_KEY: process.env.RAPIDAPI_KEY,
    RAPIDAPI_HOST: process.env.RAPIDAPI_HOST,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
})
