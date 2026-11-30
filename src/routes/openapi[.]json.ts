import { createFileRoute } from "@tanstack/react-router";

import { defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";

const string = { type: "string" };

const image = {
  type: "object",
  properties: {
    url: string,
    height: { type: "integer" },
    width: { type: "integer" },
  },
  required: ["url", "height", "width"],
};

const link = {
  type: "object",
  properties: {
    id: string,
    name: string,
    url: { type: "string", format: "uri" },
    icon: { type: "array", items: string },
  },
  required: ["id", "name", "url", "icon"],
};

const profile = {
  type: "object",
  properties: {
    name: string,
    biography: { type: "string", description: "HTML" },
    icon: image,
    links: { type: "array", items: link },
    level: string,
    role: string,
    skills: {
      type: "array",
      items: {
        type: "object",
        properties: { name: string, value: { type: "integer" } },
        required: ["name", "value"],
      },
    },
  },
  required: ["name", "biography", "icon", "links", "level", "role", "skills"],
};

const work = {
  type: "object",
  properties: {
    id: string,
    link,
    description: { type: "string", description: "HTML" },
    img: image,
    blurb: string,
    meta: string,
    stack: { type: "array", items: string },
    type: string,
    year: string,
  },
  required: [
    "id",
    "link",
    "description",
    "img",
    "blurb",
    "meta",
    "stack",
    "type",
    "year",
  ],
};

const jsonResponse = (description: string, schema: object) => ({
  "200": { description, content: { "application/json": { schema } } },
});

export const Route = createFileRoute("/openapi.json")({
  server: {
    handlers: {
      GET: () =>
        Response.json({
          openapi: "3.1.0",
          info: {
            title: `${defaultTitle} API`,
            version: "1.0.0",
            description:
              "Read-only JSON of the profile and works shown on Amemiya Riya Links.",
          },
          servers: [{ url: defaultUrl }],
          paths: {
            "/api/profile.json": {
              get: {
                operationId: "getProfile",
                summary: "Get the profile of Amemiya Riya",
                responses: jsonResponse("Profile", profile),
              },
            },
            "/api/works.json": {
              get: {
                operationId: "listWorks",
                summary: "List the works of Amemiya Riya",
                responses: jsonResponse("Works", {
                  type: "object",
                  properties: { contents: { type: "array", items: work } },
                  required: ["contents"],
                }),
              },
            },
          },
        }),
    },
  },
});
