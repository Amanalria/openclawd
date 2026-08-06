import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

function NotFoundComponent() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-24">
      <p className="text-[13px] font-medium tracking-wide text-muted-foreground uppercase">
        Error 404
      </p>
      <h1 className="mt-3 text-[2.1rem] leading-[1.1] font-semibold tracking-tight sm:text-5xl">
        This page is not here
      </h1>
      <p className="mt-6 text-[19px] leading-relaxed text-muted-foreground">
        The link may be old, or I may have moved the page. Nothing is broken on your side.
      </p>
      <ul className="mt-8 space-y-2 text-[16px]">
        {([
          ["/", "Read the main article"],
          ["/about", "About this site"],
          ["/contact", "Contact me"],
        ] as const).map(([to, label]) => (
          <li key={to}>
            <Link
              to={to}
              className="underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "OpenClawd — Practical notes on agentic AI and AI tools" },
      {
        name: "description",
        content:
          "Hand-written notes on agentic AI, real workflows, and how tools like ChatGPT, Claude, Gemini, Cursor and Lovable are actually used.",
      },
      { name: "author", content: "Aman Alria" },
      { name: "google-site-verification", content: "og98GSFzu526BgUoNuI1T8pofHTRU2rJXAQ0byy85RA" },
      { name: "google-adsense-account", content: "ca-pub-3637142912999396" },
      { property: "og:site_name", content: "OpenClawd" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/images/openclawd-logo.png" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "OpenClawd RSS feed",
        href: "/rss.xml",
      },
    ],
    scripts: [
      {
        async: true,
        src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3637142912999396",
        crossOrigin: "anonymous",
      },
      {
        async: true,
        src: "https://www.googletagmanager.com/gtag/js?id=G-530713874",
      },
      {
        children: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-530713874');
        `,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  useEffect(() => {
    const sendPageView = () => {
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", "page_view", {
          page_path: window.location.pathname,
          page_title: document.title,
        });
      }
    };

    const unsubscribe = router.subscribe("onResolved", sendPageView);
    return () => unsubscribe();
  }, [router]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <div className="flex-1">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </div>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
