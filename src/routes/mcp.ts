import { createFileRoute } from "@tanstack/react-router";

import { handleMcpPost } from "@/lib/mcp";

const methodNotAllowed = () =>
  new Response("Method Not Allowed", {
    headers: { Allow: "POST" },
    status: 405,
  });

export const Route = createFileRoute("/mcp")({
  server: {
    handlers: {
      DELETE: methodNotAllowed,
      GET: methodNotAllowed,
      POST: ({ request }) => handleMcpPost(request),
    },
  },
});
