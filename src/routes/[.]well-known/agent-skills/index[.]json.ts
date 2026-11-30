import { createFileRoute } from "@tanstack/react-router";

import {
  agentSkillDescription,
  agentSkillName,
  agentSkillPath,
  getAgentSkillMarkdown,
} from "@/lib/getAgentSkillMarkdown";

const sha256 = async (text: string): Promise<string> => {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return Array.from(new Uint8Array(hash), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
};

export const Route = createFileRoute("/.well-known/agent-skills/index.json")({
  server: {
    handlers: {
      GET: async () =>
        Response.json({
          $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
          skills: [
            {
              name: agentSkillName,
              type: "skill-md",
              description: agentSkillDescription,
              url: agentSkillPath,
              digest: `sha256:${await sha256(getAgentSkillMarkdown())}`,
            },
          ],
        }),
    },
  },
});
