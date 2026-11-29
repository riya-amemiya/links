import { createFileRoute } from "@tanstack/react-router";

import { StageSelect } from "@/components/arcade/stage-select";
import { defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";
import { getContent } from "@/lib/getContent";
import { getPageHead } from "@/lib/getPageHead";

export const Route = createFileRoute("/works/")({
  head: () =>
    getPageHead({
      canonical: `${defaultUrl}/works`,
      description:
        "Open source works by Amemiya Riya, including V8 Torque tooling, Rust CLIs, TypeScript libraries, conference slides, and articles.",
      title: `Works | ${defaultTitle}`,
    }),
  component: Works,
});

function Works() {
  const works = getContent("works");
  return <StageSelect works={works.contents.toReversed()} />;
}
