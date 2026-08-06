import { createFileRoute, notFound } from "@tanstack/react-router";
import { AuthorBox } from "../components/AuthorBox";
import { findPost, postPath } from "../lib/posts";
import { postBodies } from "../posts/registry";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const post = findPost(params.slug);
    if (!post || post.slug === "" || !postBodies[post.slug]) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return {};
    const url = postPath(post.slug);
    const fullTitle = `${post.title} — OpenClawd`;
    return {
      meta: [
        { title: fullTitle },
        { name: "description", content: post.description },
        { name: "author", content: "Aman Alria" },
        { property: "og:title", content: fullTitle },
        { property: "og:description", content: post.description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:site_name", content: "OpenClawd" },
        { property: "article:author", content: "Aman Alria" },
        { property: "article:published_time", content: post.date },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: fullTitle },
        { name: "twitter:description", content: post.description },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.description,
            author: { "@type": "Person", name: "Aman Alria", url: "/about" },
            publisher: { "@type": "Organization", name: "OpenClawd" },
            datePublished: post.date,
            dateModified: post.date,
            inLanguage: "en",
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
          }),
        },
      ],
    };
  },
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  const Body = postBodies[post.slug]!;

  return (
    <main className="mx-auto max-w-3xl px-5 pt-14">
      <article>
        <p className="text-[13px] font-medium tracking-wide text-muted-foreground uppercase">
          {post.kicker}
        </p>
        <h1 className="mt-3 text-[2.1rem] leading-[1.1] font-semibold tracking-tight sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-6 text-[19px] leading-relaxed text-muted-foreground">{post.description}</p>
        <p className="mt-6 text-[13px] text-muted-foreground">
          By{" "}
          <a href="/about" className="underline decoration-border underline-offset-4">
            Aman Alria
          </a>{" "}
          · Updated {post.dateLabel} · {post.readingTime}
        </p>
        <div className="prose-page mt-10 pb-4">
          <Body />
        </div>
        <AuthorBox />
      </article>
    </main>
  );
}
