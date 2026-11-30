import { createFileRoute } from "@tanstack/react-router";

import { mcpCapabilities, mcpEndpoint, mcpServerInfo } from "@/lib/mcp";

export const Route = createFileRoute("/.well-known/mcp/server-card.json")({
  server: {
    handlers: {
      GET: () =>
        Response.json({
          serverInfo: mcpServerInfo,
          endpoint: mcpEndpoint,
          capabilities: mcpCapabilities,
        }),
    },
  },
});
