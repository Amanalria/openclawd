export type Post = {
  /** Empty slug means this post lives at the site root ("/"). */
  slug: string;
  title: string;
  kicker: string;
  description: string;
  /** ISO date, used for meta and sorting. */
  date: string;
  dateLabel: string;
  readingTime: string;
};

/**
 * Single place to register writing. Add a new entry here and drop a matching
 * body component in src/posts/<slug>.tsx — it then shows up on the home page,
 * in the RSS feed, and at /<slug> with no other changes.
 */
export const posts: Post[] = [
  {
    slug: "",
    title: "Agentic AI, honestly: what actually works in 2026",
    kicker: "Agentic AI · Long read",
    description:
      "How agent loops really behave, why context matters more than clever prompts, and where ChatGPT, Claude, Gemini, Cursor and Lovable each earn their place.",
    date: "2026-08-06",
    dateLabel: "6 August 2026",
    readingTime: "About a 15 minute read",
  },
];

export const postPath = (slug: string) => (slug === "" ? "/" : `/${slug}`);

export const otherPosts = () => posts.filter((p) => p.slug !== "");

export const findPost = (slug: string) => posts.find((p) => p.slug === slug);
