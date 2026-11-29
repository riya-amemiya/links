import { createFileRoute } from "@tanstack/react-router";

import { defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";
import {
  agentSkillDescription,
  agentSkillPath,
} from "@/lib/getAgentSkillMarkdown";

const representativeQueries = [
  "Who is Amemiya Riya?",
  "What open source projects has Amemiya Riya built?",
  "Where can I find the conference slides and articles of Amemiya Riya?",
];

export const Route = createFileRoute("/.well-known/ai-catalog.json")({
  server: {
    handlers: {
      GET: () => {
        const { hostname } = new URL(defaultUrl);
        return Response.json({
          specVersion: "0.9",
          host: {
            displayName: defaultTitle,
            documentationUrl: `${defaultUrl}/llms.txt`,
          },
          entries: [
            {
              identifier: `urn:air:${hostname}:links:mcp`,
              displayName: `${defaultTitle} MCP server`,
              description:
                "Read-only MCP server that returns the profile and works of Amemiya Riya as Markdown.",
              type: "application/mcp-server-card+json",
              url: `${defaultUrl}/.well-known/mcp/server-card.json`,
              representativeQueries,
            },
            {
              identifier: `urn:air:${hostname}:links:skill`,
              displayName: `${defaultTitle} agent skill`,
              description: agentSkillDescription,
              type: "application/agent-skills+md",
              url: `${defaultUrl}${agentSkillPath}`,
              representativeQueries,
            },
          ],
        });
      },
    },
  },
});
