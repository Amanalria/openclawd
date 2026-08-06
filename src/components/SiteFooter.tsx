import { Link } from "@tanstack/react-router";

const readLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

const legalLinks = [
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms and Conditions" },
  { to: "/disclaimer", label: "Disclaimer" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-secondary/30">
      <div className="mx-auto max-w-3xl px-5 py-12">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-[16px] font-semibold tracking-tight">
              Open<span className="text-muted-foreground">Clawd</span>
            </p>
            <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-muted-foreground">
              A small, independent notebook about how AI is really used at work. Written by hand,
              edited slowly, updated only when something real changes.
            </p>
            <a
              href="mailto:amanalria9@gmail.com"
              className="mt-4 inline-block text-[14px] underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              amanalria9@gmail.com
            </a>
          </div>

          <nav aria-label="Site pages">
            <p className="text-[12px] font-semibold tracking-wide text-muted-foreground uppercase">
              Read
            </p>
            <ul className="mt-3 space-y-2">
              {readLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[14px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/rss.xml"
                  className="text-[14px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  RSS feed
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal pages">
            <p className="text-[12px] font-semibold tracking-wide text-muted-foreground uppercase">
              Legal
            </p>
            <ul className="mt-3 space-y-2">
              {legalLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[14px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-border/60 pt-6">
          <p className="text-[12px] text-muted-foreground">
            © {new Date().getFullYear()} OpenClawd. Written by Aman Alria.
          </p>
        </div>
      </div>
    </footer>
  );
}
