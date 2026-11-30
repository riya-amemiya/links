import { createFileRoute, notFound } from "@tanstack/react-router";

import { StageBriefing } from "@/components/arcade/stage-briefing";
import { defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";
import { getContent } from "@/lib/getContent";
import { getPageHead } from "@/lib/getPageHead";
import { getWorkSlug } from "@/lib/getWorkSlug";

export const Route = createFileRoute("/works/$slug")({
  loader: ({ params }) => {
    const contents = getContent("works").contents.toReversed();
    const index = contents.findIndex(
      (content) => getWorkSlug(content) === params.slug,
    );
    const work = contents[index];
    if (!work) {
      throw notFound();
    }
    const previous = contents[(index - 1 + contents.length) % contents.length];
    const next = contents[(index + 1) % contents.length];
    return {
      index,
      nextSlug: getWorkSlug(next ?? work),
      previousSlug: getWorkSlug(previous ?? work),
      total: contents.length,
      work,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: `Works | ${defaultTitle}` }] };
    }
    const canonical = `${defaultUrl}/works/${getWorkSlug(loaderData.work)}`;
    return getPageHead({
      canonical,
      description: loaderData.work.blurb,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: loaderData.work.link.name,
        description: loaderData.work.blurb,
        url: canonical,
        codeRepository: loaderData.work.link.url,
        keywords: loaderData.work.stack.join(", "),
        dateCreated: loaderData.work.year,
        author: {
          "@type": "Person",
          name: getContent("profile").name,
          url: defaultUrl,
        },
      },
      title: `${loaderData.work.link.name} | ${defaultTitle}`,
    });
  },
  component: WorkDetail,
});

function WorkDetail() {
  const { index, nextSlug, previousSlug, total, work } = Route.useLoaderData();
  return (
    <StageBriefing
      index={index}
      nextSlug={nextSlug}
      previousSlug={previousSlug}
      total={total}
      work={work}
    />
  );
}
