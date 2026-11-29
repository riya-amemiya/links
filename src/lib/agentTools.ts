import { getContent } from "@/lib/getContent";
import { getPageMarkdown } from "@/lib/getPageMarkdown";
import { getWorkSlug } from "@/lib/getWorkSlug";

const workSlugs = getContent("works").contents.map((content) =>
  getWorkSlug(content),
);

export const agentTools = [
  {
    name: "get_profile",
    title: "Get profile",
    description:
      "Returns the profile of Amemiya Riya as Markdown: biography, skills, and social links.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_works",
    title: "List works",
    description:
      "Returns the list of open source works by Amemiya Riya as Markdown, with a link to each work page.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_work",
    title: "Get work",
    description:
      "Returns the details of one work as Markdown: summary, type, year, stack, and source repository.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Slug of the work, as listed by list_works.",
          enum: workSlugs,
        },
      },
      required: ["slug"],
    },
  },
];

export const runAgentTool = (
  name: unknown,
  args: unknown,
): { isError: boolean; text: string } | undefined => {
  if (name === "get_profile") {
    return { isError: false, text: getPageMarkdown("/home") ?? "" };
  }
  if (name === "list_works") {
    return { isError: false, text: getPageMarkdown("/works") ?? "" };
  }
  if (name !== "get_work") {
    return undefined;
  }
  const slug =
    typeof args === "object" && args !== null && "slug" in args
      ? args.slug
      : undefined;
  const markdown =
    typeof slug === "string" && workSlugs.includes(slug)
      ? getPageMarkdown(`/works/${slug}`)
      : undefined;
  return markdown
    ? { isError: false, text: markdown }
    : {
        isError: true,
        text: `Unknown work slug. Use one of ${workSlugs.join(", ")}.`,
      };
};
