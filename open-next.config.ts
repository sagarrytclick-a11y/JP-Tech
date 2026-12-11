import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext configuration for Cloudflare Workers.
 *
 * The app renders most marketing pages statically (served straight from the
 * Workers static assets binding) and keeps the admin/blog API dynamic, so the
 * default config is enough. To enable persistent ISR/SSG caching, create an R2
 * bucket, add the `NEXT_INC_CACHE_R2_BUCKET` binding in `wrangler.jsonc`, and
 * switch to the R2 incremental cache:
 *
 *   import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
 *   export default defineCloudflareConfig({ incrementalCache: r2IncrementalCache });
 */
const config = {
  ...defineCloudflareConfig({}),
  // `npm run build` runs this adapter, so tell OpenNext to invoke Next.js
  // directly instead of `npm run build` again (which would recurse forever).
  buildCommand: "next build",
};

export default config;
