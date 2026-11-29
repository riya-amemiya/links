import { createMiddleware, createStart } from "@tanstack/react-start";

import { getPageMarkdown } from "@/lib/getPageMarkdown";
import { resolveRateLimitKey } from "@/lib/rate-limit";

const homeLinkHeader = [
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</openapi.json>; rel="service-desc"; type="application/vnd.oai.openapi+json"',
  '</llms.txt>; rel="service-doc"',
  '</llms.txt>; rel="describedby"',
].join(", ");

const rateLimitMiddleware = createMiddleware().server(
  async ({ next, request }) => {
    const { env } = await import("cloudflare:workers");
    const { success } = await env.RATE_LIMITER.limit({
      key: resolveRateLimitKey(request.headers),
    });
    return success
      ? next()
      : new Response("Too Many Requests", {
          headers: {
            "Retry-After": "60",
          },
          status: 429,
        });
  },
);

const securityHeadersMiddleware = createMiddleware().server(
  async ({ next }) => {
    const result = await next();
    if (import.meta.env.PROD) {
      result.response.headers.set(
        "Permissions-Policy",
        "camera=(), microphone=(), geolocation=()",
      );
      result.response.headers.set("Access-Control-Allow-Origin", "same-origin");
    }
    return result;
  },
);

const markdownNegotiationMiddleware = createMiddleware().server(
  async ({ next, request }) => {
    const { pathname } = new URL(request.url);
    const markdown = getPageMarkdown(pathname);
    if (markdown === undefined) {
      return next();
    }
    const headers = new Headers({ Vary: "Accept" });
    if (pathname === "/") {
      headers.set("Link", homeLinkHeader);
    }
    if (request.headers.get("Accept")?.includes("text/markdown")) {
      headers.set("Content-Type", "text/markdown; charset=utf-8");
      return new Response(markdown, { headers });
    }
    const result = await next();
    for (const [name, value] of headers) {
      result.response.headers.append(name, value);
    }
    return result;
  },
);

export const startInstance = createStart(() => ({
  requestMiddleware: [
    rateLimitMiddleware,
    securityHeadersMiddleware,
    markdownNegotiationMiddleware,
  ],
}));
