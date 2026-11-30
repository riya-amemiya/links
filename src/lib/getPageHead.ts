import { defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";

export const openGraphImageMeta = [
  { property: "og:image", content: `${defaultUrl}/opengraph-image.png` },
  { property: "og:image:type", content: "image/png" },
  { property: "og:image:width", content: "1920" },
  { property: "og:image:height", content: "1080" },
  { property: "og:type", content: "website" },
];

export const getPageHead = ({
  canonical,
  description,
  structuredData,
  title,
}: {
  canonical: string;
  description: string;
  structuredData?: Record<string, unknown>;
  title: string;
}) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: canonical },
    { property: "og:site_name", content: defaultTitle },
    ...openGraphImageMeta,
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...(structuredData ? [{ "script:ld+json": structuredData }] : []),
  ],
  links: [{ rel: "canonical", href: canonical }],
});
