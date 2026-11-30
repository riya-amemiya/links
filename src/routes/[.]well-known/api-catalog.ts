import { createFileRoute } from "@tanstack/react-router";

import { defaultUrl } from "@/config/defaultUrl";

const serviceDoc = [{ href: `${defaultUrl}/llms.txt`, type: "text/plain" }];

export const Route = createFileRoute("/.well-known/api-catalog")({
  server: {
    handlers: {
      GET: () =>
        Response.json(
          {
            linkset: [
              {
                anchor: `${defaultUrl}/api`,
                "service-desc": [
                  {
                    href: `${defaultUrl}/openapi.json`,
                    type: "application/vnd.oai.openapi+json",
                  },
                ],
                "service-doc": serviceDoc,
              },
              {
                anchor: `${defaultUrl}/mcp`,
                "service-desc": [
                  {
                    href: `${defaultUrl}/.well-known/mcp/server-card.json`,
                    type: "application/json",
                  },
                ],
                "service-doc": serviceDoc,
              },
            ],
          },
          {
            headers: {
              "Content-Type":
                'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
            },
          },
        ),
    },
  },
});
