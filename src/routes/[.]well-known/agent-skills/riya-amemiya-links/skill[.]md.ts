import { createFileRoute } from "@tanstack/react-router";

import { getAgentSkillMarkdown } from "@/lib/getAgentSkillMarkdown";

export const Route = createFileRoute(
  "/.well-known/agent-skills/riya-amemiya-links/skill.md",
)({
  server: {
    handlers: {
      GET: () =>
        new Response(getAgentSkillMarkdown(), {
          headers: { "Content-Type": "text/markdown; charset=utf-8" },
        }),
    },
  },
});
