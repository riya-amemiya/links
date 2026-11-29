import { defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";
import { agentTools } from "@/lib/agentTools";
import { getContent } from "@/lib/getContent";
import { getWorkSlug } from "@/lib/getWorkSlug";

export const agentSkillName = "riya-amemiya-links";

export const agentSkillPath = `/.well-known/agent-skills/${agentSkillName}/skill.md`;

export const agentSkillDescription =
  "Look up the profile, social links, and open source works of Amemiya Riya on Amemiya Riya Links. Use when asked who Amemiya Riya is, what they work on, or where to find their projects, slides, and articles.";

export const getAgentSkillMarkdown = (): string =>
  [
    "---",
    `name: ${agentSkillName}`,
    `description: ${agentSkillDescription}`,
    "---",
    "",
    `# ${defaultTitle}`,
    "",
    `${defaultTitle} (${defaultUrl}) is the profile and portfolio site of Amemiya Riya.`,
    "",
    "## How to read the site",
    "",
    `- Call the MCP server at ${defaultUrl}/mcp over Streamable HTTP. Tools are ${agentTools.map(({ name }) => name).join(", ")}.`,
    "- Request any page with `Accept: text/markdown` to receive Markdown instead of HTML.",
    `- Read JSON from ${defaultUrl}/api/profile.json and ${defaultUrl}/api/works.json, described by ${defaultUrl}/openapi.json.`,
    `- Read ${defaultUrl}/llms.txt for a summary of the whole site.`,
    "",
    "## Pages",
    "",
    `- ${defaultUrl}/home shows the profile, skills, and links.`,
    `- ${defaultUrl}/works lists the works.`,
    ...getContent("works").contents.map(
      (content) =>
        `- ${defaultUrl}/works/${getWorkSlug(content)} describes ${content.link.name}.`,
    ),
    "",
  ].join("\n");
