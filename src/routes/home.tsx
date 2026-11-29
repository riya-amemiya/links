import { createFileRoute } from "@tanstack/react-router";

import { CharacterSelect } from "@/components/arcade/character-select";
import { defaultDescription, defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";
import { getContent } from "@/lib/getContent";
import { getPageHead } from "@/lib/getPageHead";

export const Route = createFileRoute("/home")({
  head: () => {
    const profile = getContent("profile");
    return getPageHead({
      canonical: `${defaultUrl}/home`,
      description:
        "Profile of Amemiya Riya, a V8 contributor and platform engineer, with skills and links to GitHub, Zenn, LinkedIn, and more.",
      structuredData: {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        mainEntity: {
          "@type": "Person",
          name: profile.name,
          url: defaultUrl,
          image: `${defaultUrl}${profile.icon.url}`,
          jobTitle: profile.role,
          description: defaultDescription,
          knowsAbout: profile.skills.map(({ name }) => name),
          sameAs: profile.links.map(({ url }) => url),
        },
      },
      title: `Home | ${defaultTitle}`,
    });
  },
  component: Home,
});

function Home() {
  const profile = getContent("profile");
  return <CharacterSelect profile={profile} />;
}
