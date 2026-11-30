import { createFileRoute } from "@tanstack/react-router";

import { BonusStage } from "@/components/arcade/bonus-stage";
import { defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";
import { getPageHead } from "@/lib/getPageHead";

export const Route = createFileRoute("/lab")({
  head: () =>
    getPageHead({
      canonical: `${defaultUrl}/lab`,
      description:
        "Bonus stage of Amemiya Riya Links, a combo-rush mini game where you chain taps before the charge bar empties.",
      title: `Lab | ${defaultTitle}`,
    }),
  component: BonusStage,
});
