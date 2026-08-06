import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/Page";

const title = "Disclaimer — OpenClawd";
const description =
  "Editorial disclaimer for OpenClawd: our AI articles are information and opinion, not professional advice, and tool details change quickly.";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://openclawd.in/disclaimer" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://openclawd.in/disclaimer" }],
  }),
  component: Disclaimer,
});

function Disclaimer() {
  return (
    <Page
      title="Disclaimer"
      updated="6 August 2026"
      intro="Everything here is written in good faith, from real use. It is still only one person's experience — please treat it that way."
    >
      <h2>Information only</h2>
      <p>
        All content on OpenClawd is published for general information and educational purposes. It
        does not constitute professional advice of any kind — legal, financial, medical, security or
        engineering. Before making a decision that affects your money, your data or your users,
        please consult a qualified professional and test things yourself.
      </p>

      <h2>Tools change fast</h2>
      <p>
        Model versions, context limits, pricing tiers, rate limits and feature names in the AI
        industry change month to month, sometimes week to week. A workflow that worked when an
        article was written may behave differently by the time you read it. Always check the vendor's
        official documentation for current details.
      </p>

      <h2>Personal experience, not a lab test</h2>
      <p>
        When we say a tool handled a task well or badly, that reflects specific tasks on specific
        days. We are not a benchmarking lab. Your prompts, codebase, language and data will produce
        different results, and that is normal.
      </p>

      <h2>No affiliation</h2>
      <p>
        OpenClawd is not affiliated with, endorsed by, or sponsored by OpenAI, Anthropic, Google,
        Cursor, Lovable or any other company mentioned. Trademarks belong to their owners and are
        referenced only for commentary and identification.
      </p>

      <h2>External links</h2>
      <p>
        We link out to documentation, research and news. We cannot guarantee the accuracy or safety
        of any external site, and a link is not an endorsement.
      </p>

      <h2>Advertising</h2>
      <p>
        Ads that may appear on this site are served by third-party networks and are not editorially
        reviewed by us. Their presence is not a recommendation. If a piece of content is ever paid
        for, it will say so plainly at the top.
      </p>

      <h2>Use at your own risk</h2>
      <p>
        Any action you take based on what you read here is your own responsibility. OpenClawd accepts
        no liability for losses arising from the use of this website. If you spot an error, please{" "}
        <a href="/contact">tell us</a> — we would rather fix it than defend it.
      </p>
    </Page>
  );
}