import { bindings, defineConfig } from "cf/config";

export default defineConfig(({ isPreview }) => ({
  worker: {
    name: "riya-amemiya-links",
    compatibilityDate: "2026-10-01",
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    entrypoint: "@tanstack/react-start/server-entry",
    domains: ["riya-amemiya-links.tokidux.com"],
    assets: {
      runWorkerFirst: ["/", "/home", "/works", "/works/*", "/lab"],
    },
    env: {
      ASSETS: bindings.assets(),
      RATE_LIMITER: bindings.rateLimit({
        namespace: isPreview ? "814202" : "814201",
        simple: { limit: 600, period: 60 },
      }),
    },
    observability: { enabled: true },
    placement: { mode: "smart" },
    workersDev: false,
    previewUrls: true,
  },
}));
