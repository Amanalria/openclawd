import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/Page";

const title = "Contact — OpenClawd";
const description =
  "Get in touch with OpenClawd for corrections, questions, feedback or editorial enquiries about our AI coverage.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://openclawd.in/contact" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://openclawd.in/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <Page
      title="Contact"
      intro="Real replies, from a real person. I usually answer within two or three days — sooner if you are pointing out a mistake in an article."
    >
      <h2>Email</h2>
      <p>
        <a href="mailto:amanalria9@gmail.com">amanalria9@gmail.com</a>
      </p>
      <p>
        This inbox is read by Aman Alria, the person who writes everything on OpenClawd. Mail sent
        here reaches a human, not a form queue.
      </p>

      <h2>Good reasons to write in</h2>
      <ul>
        <li>
          <strong>A correction.</strong> If a benchmark, price, feature or date here is wrong, send
          the source and it gets fixed with a dated note.
        </li>
        <li>
          <strong>A question about a workflow.</strong> If an agent setup described here did not work
          for you, tell me what broke — those emails often become the next article.
        </li>
        <li>
          <strong>Editorial or partnership enquiries.</strong> Happy to talk. Anything paid gets
          labelled clearly on the page.
        </li>
        <li>
          <strong>Privacy requests.</strong> To ask what data is held about you or to have it
          removed, write in with Privacy request as the subject line.
        </li>
      </ul>

      <h2>What I cannot help with</h2>
      <p>
        I do not write guest posts for backlinks, do not sell link placements, and cannot offer paid
        consulting through this site. No hard feelings — it just keeps the writing independent.
      </p>

      <h2>Response time</h2>
      <p>
        This is a side project, so mail is read in batches, usually in the evenings. If something is
        time-sensitive, put "urgent" in the subject and I will move it to the top of the pile.
      </p>
    </Page>
  );
}