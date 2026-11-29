import { createFileRoute } from "@tanstack/react-router";

import { getContent } from "@/lib/getContent";

export const Route = createFileRoute("/api/works.json")({
  server: {
    handlers: {
      GET: () => Response.json(getContent("works")),
    },
  },
});
