import { createFileRoute } from "@tanstack/react-router";

import { defaultDescription, defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";
import { agentSkillPath } from "@/lib/getAgentSkillMarkdown";
import { getContent } from "@/lib/getContent";
import { getWorkSlug } from "@/lib/getWorkSlug";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () => {
        const profile = getContent("profile");
        return new Response(
          [
            `# ${defaultTitle}`,
            "",
            `> ${defaultDescription}`,
            "",
            `- Name: ${profile.name}`,
            `- Role: ${profile.role}`,
            `- Skills: ${profile.skills.map(({ name }) => name).join(", ")}`,
            "",
            "## Pages",
            "",
            `- [Home](${defaultUrl}/home): Profile, skills, and links of ${profile.name}`,
            `- [Works](${defaultUrl}/works): Open source works by ${profile.name}`,
            "",
            "## Agents",
            "",
            `- [MCP server](${defaultUrl}/mcp): Streamable HTTP endpoint with the get_profile, list_works, and get_work tools`,
            `- [OpenAPI](${defaultUrl}/openapi.json): JSON API for the profile and works`,
            `- [Agent skill](${defaultUrl}${agentSkillPath}): How to read this site as an agent`,
            `- [Home as Markdown](${defaultUrl}/home): Request any page with Accept: text/markdown to receive Markdown`,
            "",
            "## Links",
            "",
            ...profile.links.map(({ name, url }) => `- [${name}](${url})`),
            "",
            "## Works",
            "",
            ...getContent("works").contents.map(
              (content) =>
                `- [${content.link.name}](${defaultUrl}/works/${getWorkSlug(content)}): ${content.blurb}`,
            ),
            "",
          ].join("\n"),
          { headers: { "Content-Type": "text/plain; charset=utf-8" } },
        );
      },
    },
  },
});
