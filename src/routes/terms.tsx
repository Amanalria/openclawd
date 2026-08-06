import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/Page";

const title = "Terms & Conditions — OpenClawd";
const description =
  "The terms that apply when you read or use OpenClawd, including acceptable use, intellectual property and limitation of liability.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://openclawd.in/terms" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://openclawd.in/terms" }],
  }),
  component: Terms,
});

function Terms() {
  return (
    <Page
      title="Terms & Conditions"
      updated="6 August 2026"
      intro="Plain terms for a small publication. By reading OpenClawd you agree to what follows."
    >
      <h2>1. Acceptance</h2>
      <p>
        By accessing this website you accept these terms in full. If you disagree with any part of
        them, please stop using the site.
      </p>

      <h2>2. What this site is</h2>
      <p>
        OpenClawd publishes editorial articles and opinions about artificial intelligence, tools and
        workflows. It is journalism and commentary — not professional, legal, financial, medical or
        engineering advice, and not a service you subscribe to.
      </p>

      <h2>3. Intellectual property</h2>
      <p>
        Unless stated otherwise, all text, layout, design and graphics on this site belong to
        OpenClawd. You may read, print and share links for personal, non-commercial use. You may not
        republish full articles, scrape the site to train or resell a dataset, or present our work as
        your own. Short quotations with clear attribution and a link back are always welcome.
      </p>
      <p>
        Product names, logos and trademarks mentioned in articles belong to their respective owners
        and are used for identification and commentary only.
      </p>

      <h2>4. Acceptable use</h2>
      <ul>
        <li>Do not attempt to disrupt, overload or gain unauthorised access to the site.</li>
        <li>Do not use automated tools to copy content in bulk.</li>
        <li>Do not use the site for anything unlawful.</li>
      </ul>

      <h2>5. Accuracy and updates</h2>
      <p>
        AI products change weekly. We work hard to be accurate on the day of publishing, but details
        such as prices, limits, model names and features can go out of date. Articles may be edited
        or corrected at any time without notice, though material corrections are dated.
      </p>

      <h2>6. Third-party links and advertising</h2>
      <p>
        The site links to external websites and may display advertising served by third parties. We
        do not control that content and are not responsible for it. Following a link or an ad is at
        your own discretion.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        The content is provided "as is". To the fullest extent permitted by law, OpenClawd is not
        liable for any loss or damage — including lost data, lost profit or business interruption —
        arising from your use of, or reliance on, anything published here.
      </p>

      <h2>8. Privacy</h2>
      <p>
        Your use of the site is also governed by our <a href="/privacy-policy">Privacy Policy</a> and{" "}
        <a href="/disclaimer">Disclaimer</a>.
      </p>

      <h2>9. Changes to these terms</h2>
      <p>
        These terms may be updated as the site grows. Continued use after an update means you accept
        the revised terms.
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions about these terms? Write to{" "}
        <a href="mailto:amanalria9@gmail.com">amanalria9@gmail.com</a>.
      </p>
    </Page>
  );
}