import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { posts, postPath } from "../lib/posts";

const SITE_NAME = "OpenClawd";
const SITE_DESCRIPTION =
  "Plain notes on agentic AI and the AI tools people actually use at work, written by Aman Alria.";

const items = posts.map((post) => ({
  path: postPath(post.slug),
  title: post.title,
  description: post.description,
  pubDate: new Date(`${post.date}T00:00:00Z`).toUTCString(),
}));

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
          `  <channel>`,
          `    <title>${escapeXml(SITE_NAME)}</title>`,
          `    <link>${origin}/</link>`,
          `    <description>${escapeXml(SITE_DESCRIPTION)}</description>`,
          `    <language>en</language>`,
          `    <atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml" />`,
          ...items.map((item) =>
            [
              `    <item>`,
              `      <title>${escapeXml(item.title)}</title>`,
              `      <link>${origin}${item.path}</link>`,
              `      <guid isPermaLink="true">${origin}${item.path}</guid>`,
              `      <description>${escapeXml(item.description)}</description>`,
              `      <author>amanalria9@gmail.com (Aman Alria)</author>`,
              `      <pubDate>${item.pubDate}</pubDate>`,
              `    </item>`,
            ].join("\n"),
          ),
          `  </channel>`,
          `</rss>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
