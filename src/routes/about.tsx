import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/Page";
import { AuthorBox } from "../components/AuthorBox";

const title = "About Us — OpenClawd";
const description =
  "Who writes OpenClawd, why this site exists, and how these notes on agentic AI and AI tools are researched and edited.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://openclawd.in/about" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://openclawd.in/about" }],
  }),
  component: About,
});

function About() {
  return (
    <Page
      title="About Us"
      intro="OpenClawd is a one-person notebook. No newsroom, no funding round, no growth team — just someone who uses these tools every day and writes down what actually held up."
    >
      <h2>Why this site exists</h2>
      <p>
        Most AI writing online stops at the beginner step: what a chatbot is, how to write a prompt,
        which tool is trending this week. That was useful in 2023. It is noise now. The harder
        questions — how do you hand a task to an agent without losing control of it, when is a
        long-context model the wrong answer, what breaks when an AI writes code you did not read —
        are the ones almost nobody writes about honestly, because honest answers include failures.
      </p>
      <p>
        So this site keeps a narrow scope on purpose: agentic AI, verified AI news, and the small
        number of tools that genuinely change how work gets done. If a topic does not pass the
        would I tell a friend this over coffee test, it does not get published.
      </p>

      <h2>Who writes it</h2>
      <p>
        My name is Aman Alria, and I am an independent writer and builder based in India. My days are
        spent shipping small
        software projects, and the AI tools discussed here are the ones in my actual working setup —
        not a review queue handed to me by a vendor. When I have not used something long enough to
        have an opinion, I say so in the article instead of borrowing someone else's verdict.
      </p>

      <h2>How the notes are made</h2>
      <ul>
        <li>Every tool claim comes from a task I ran myself, usually over several weeks.</li>
        <li>
          News is only repeated after it appears in a primary source — a company's own release,
          documentation, or a filing — never from a screenshot going viral.
        </li>
        <li>
          When something turns out to be wrong, the article gets corrected in place with a dated
          note. Quietly deleting a mistake is worse than making it.
        </li>
        <li>
          Nothing here is sponsored. If that ever changes, it will be labelled at the top of the
          page, not buried in a footer.
        </li>
      </ul>

      <h2>What you can expect</h2>
      <p>
        Slow publishing, plain language, and no urgency theatre. AI moves fast, but useful
        understanding does not. If a week goes by without a post, it means nothing worth your
        attention happened — which, honestly, is most weeks.
      </p>
      <p>
        If something here saved you an hour, or if you think a claim is wrong, please tell me. The{" "}
        <a href="/contact">contact page</a> reaches me directly, and I read everything.
      </p>
      <AuthorBox />
    </Page>
  );
}