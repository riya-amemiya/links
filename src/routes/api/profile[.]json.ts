import { createFileRoute } from "@tanstack/react-router";

import { getContent } from "@/lib/getContent";

export const Route = createFileRoute("/api/profile.json")({
  server: {
    handlers: {
      GET: () => Response.json(getContent("profile")),
    },
  },
});
