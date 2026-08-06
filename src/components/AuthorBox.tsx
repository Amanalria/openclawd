export function AuthorBox() {
  return (
    <aside className="mt-16 rounded-2xl border border-border/70 bg-secondary/40 p-6">
      <p className="text-[12px] font-semibold tracking-wide text-muted-foreground uppercase">
        About the author
      </p>
      <div className="mt-4 flex items-start gap-4">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground text-[15px] font-semibold text-background"
        >
          AA
        </div>
        <div>
          <p className="text-[16px] font-semibold tracking-tight">Aman Alria</p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Writer and independent builder, based in India
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            I write OpenClawd on my own. I build small web products, use these AI tools every day,
            and write down what actually held up. If a line here looks wrong, tell me and I will fix
            it.
          </p>
          <p className="mt-3 text-[14px]">
            <a
              href="mailto:amanalria9@gmail.com"
              className="underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              amanalria9@gmail.com
            </a>
            <span className="mx-2 text-muted-foreground">·</span>
            <a
              href="/about"
              className="underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              More about this site
            </a>
          </p>
        </div>
      </div>
    </aside>
  );
}
