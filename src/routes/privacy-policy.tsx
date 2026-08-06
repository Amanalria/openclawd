import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/Page";

const title = "Privacy Policy — OpenClawd";
const description =
  "How OpenClawd handles visitor data, cookies, analytics and third-party advertising partners such as Google AdSense.";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://openclawd.in/privacy-policy" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://openclawd.in/privacy-policy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <Page
      title="Privacy Policy"
      updated="6 August 2026"
      intro="Short version: this site collects as little as possible, sells nothing about you, and this page explains the few places data does get touched."
    >
      <h2>Who we are</h2>
      <p>
        OpenClawd is an independent publication about artificial intelligence. For any privacy
        question, write to <a href="mailto:amanalria9@gmail.com">amanalria9@gmail.com</a>.
      </p>

      <h2>Information we collect</h2>
      <p>
        We do not ask you to create an account and we do not run a newsletter form on the site. Two
        kinds of information may still be recorded:
      </p>
      <ul>
        <li>
          <strong>Information you send us.</strong> If you email us, we keep that message and your
          address only for as long as needed to reply and to keep a record of corrections.
        </li>
        <li>
          <strong>Automatically collected technical data.</strong> Like almost every website, our
          hosting and analytics providers may log your IP address, browser type, device type,
          referring page and the pages you viewed.
        </li>
      </ul>

      <h2>Cookies</h2>
      <p>
        A cookie is a small text file a site or its partners store in your browser. We do not use
        cookies to profile you. Cookies on this site may come from:
      </p>
      <ul>
        <li>Basic site functionality and security provided by our hosting platform.</li>
        <li>Privacy-respecting analytics used to count page views in aggregate.</li>
        <li>Advertising partners, if and when advertising is enabled (see the next section).</li>
      </ul>
      <p>
        You can delete or block cookies in your browser settings at any time. The site will keep
        working normally without them.
      </p>

      <h2>Advertising and third-party vendors</h2>
      <p>
        We may display advertising served by Google, including Google AdSense. Please note the
        following:
      </p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on a user's prior
          visits to this website or other websites.
        </li>
        <li>
          Google's use of advertising cookies enables it and its partners to serve ads to you based
          on your visit to this and/or other sites on the Internet.
        </li>
        <li>
          You may opt out of personalised advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            rel="noopener noreferrer nofollow"
            target="_blank"
          >
            Google Ads Settings
          </a>
          , or opt out of third-party vendor use of cookies for personalised advertising at{" "}
          <a
            href="https://www.aboutads.info/choices/"
            rel="noopener noreferrer nofollow"
            target="_blank"
          >
            aboutads.info
          </a>
          .
        </li>
        <li>
          Third-party ad networks may also place cookies or web beacons. We do not control those
          technologies and recommend reading each partner's own privacy policy.
        </li>
      </ul>

      <h2>Analytics</h2>
      <p>
        We look at aggregate numbers only — which articles are read, and roughly from where. We do
        not attempt to identify individual readers, and we do not connect analytics data to email
        conversations.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>To keep the site available, fast and secure.</li>
        <li>To understand which topics are worth writing more about.</li>
        <li>To reply to your messages.</li>
        <li>To meet legal obligations, if we are ever required to.</li>
      </ul>
      <p>We do not sell, rent or trade your personal information. Ever.</p>

      <h2>Data retention</h2>
      <p>
        Server and analytics logs are kept for a limited period by our providers and then removed or
        anonymised. Email correspondence is kept until it is no longer relevant.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, export or delete
        personal data we hold about you, and to object to certain processing. Email us with the
        subject line "Privacy request" and we will act on it within 30 days.
      </p>

      <h2>Children</h2>
      <p>
        This site is written for a general adult audience and is not directed at children under 13.
        We do not knowingly collect data from children. If you believe a child has sent us personal
        information, contact us and we will delete it.
      </p>

      <h2>External links</h2>
      <p>
        Articles link to documentation, tools and news sources. Once you follow a link, that site's
        own privacy policy applies. We are not responsible for their practices.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If this policy changes, the updated date at the top of the page changes with it. Significant
        changes will be noted in the article feed as well.
      </p>
    </Page>
  );
}