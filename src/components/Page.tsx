import type { ReactNode } from "react";

export function Page({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro?: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl px-5 pt-14">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      {updated && <p className="mt-3 text-[13px] text-muted-foreground">Last updated: {updated}</p>}
      {intro && <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">{intro}</p>}
      <div className="prose-page mt-8">{children}</div>
    </main>
  );
}