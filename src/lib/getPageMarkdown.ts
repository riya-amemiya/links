import { defaultDescription, defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";
import { getContent } from "@/lib/getContent";
import { getWorkSlug } from "@/lib/getWorkSlug";
import type { Content } from "@/types/worksType";

const toParagraphs = (html: string): string[] =>
  html.split(/<\/?p>/).filter((paragraph) => paragraph.trim() !== "");

const workUrl = (content: Content): string =>
  `${defaultUrl}/works/${getWorkSlug(content)}`;

const indexMarkdown = (): string =>
  [
    `# ${defaultTitle}`,
    "",
    defaultDescription,
    "",
    `- [Home](${defaultUrl}/home): Profile, skills, and links`,
    `- [Works](${defaultUrl}/works): Open source works`,
    `- [Lab](${defaultUrl}/lab): Bonus stage mini game`,
  ].join("\n");

const homeMarkdown = (): string => {
  const profile = getContent("profile");
  return [
    `# ${profile.name}`,
    "",
    ...toParagraphs(profile.biography),
    "",
    "## Skills",
    "",
    ...profile.skills.map(({ name, value }) => `- ${name}: ${value}/100`),
    "",
    "## Links",
    "",
    ...profile.links.map(({ name, url }) => `- [${name}](${url})`),
  ].join("\n");
};

const worksMarkdown = (): string =>
  [
    "# Works",
    "",
    ...getContent("works")
      .contents.toReversed()
      .map(
        (content) =>
          `- [${content.link.name}](${workUrl(content)}): ${toParagraphs(content.description).join(" ")}`,
      ),
  ].join("\n");

const workMarkdown = (content: Content): string =>
  [
    `# ${content.link.name}`,
    "",
    content.blurb,
    "",
    `- Type: ${content.type}`,
    `- Year: ${content.year}`,
    `- Stack: ${content.stack.join(", ")}`,
    `- Source: ${content.link.url}`,
    "",
    `[Back to works](${defaultUrl}/works)`,
  ].join("\n");

const labMarkdown = (): string =>
  [
    "# Bonus Stage",
    "",
    "A combo-rush mini game. Keep tapping before the charge bar empties and chain hits to push your best combo.",
    "",
    `[Back to works](${defaultUrl}/works)`,
  ].join("\n");

export const getPageMarkdown = (pathname: string): string | undefined => {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") {
    return `${indexMarkdown()}\n`;
  }
  if (path === "/home") {
    return `${homeMarkdown()}\n`;
  }
  if (path === "/works") {
    return `${worksMarkdown()}\n`;
  }
  if (path === "/lab") {
    return `${labMarkdown()}\n`;
  }
  const work = getContent("works").contents.find(
    (content) => `/works/${getWorkSlug(content)}` === path,
  );
  return work ? `${workMarkdown(work)}\n` : undefined;
};
