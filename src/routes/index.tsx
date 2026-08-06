import { createFileRoute } from "@tanstack/react-router";
import { AuthorBox } from "../components/AuthorBox";
import { otherPosts, postPath } from "../lib/posts";

const faqs = [
  [
    "Do I need to learn coding to use agents well",
    "No, but you do need to be comfortable reading structured things, whether that is a spreadsheet, a checklist or a config file.",
  ],
  [
    "Is the most expensive model always the right one",
    "No. On a task where the answer is short and the rules are clear, a cheaper model with a good brief often wins.",
  ],
  [
    "How many tools should one agent have",
    "Fewer than you think. Five clear tools beat fifteen fuzzy ones.",
  ],
  [
    "Will this replace my job",
    "It will replace parts of most jobs, starting with the parts already written down as a procedure.",
  ],
  [
    "Can I trust an agent with my company data",
    "Only with the slice it needs. Read access first, write access behind your own approval.",
  ],
  [
    "Why does the same prompt work one day and fail the next",
    "Usually the session, not the prompt. Long threads carry old decisions the model keeps honouring.",
  ],
  [
    "How do I know when to stop an agent mid task",
    "When it repeats a step it already tried. One retry is normal, two is a loop.",
  ],
] as const;

const title = "Agentic AI, Honestly: What Actually Works in 2026 — OpenClawd";
const description =
  "A plain, hands-on guide to agentic AI in 2026: how agent loops break, why context beats clever prompts, and where ChatGPT, Claude, Gemini, Cursor and Lovable each earn their place.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: "Aman Alria" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://openclawd.in/" },
      { property: "og:type", content: "article" },
      { property: "og:site_name", content: "OpenClawd" },
      {
        property: "og:image",
        content: "https://openclawd.in/images/openai-anthropic-face-off.webp",
      },
      { property: "og:image:alt", content: "Two AI lab founders facing each other" },
      { property: "article:author", content: "Aman Alria" },
      { property: "article:published_time", content: "2026-08-06" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      {
        name: "twitter:image",
        content: "https://openclawd.in/images/openai-anthropic-face-off.webp",
      },
    ],
    links: [{ rel: "canonical", href: "https://openclawd.in/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Agentic AI, honestly: what actually works in 2026",
          description,
          image: "https://openclawd.in/images/openai-anthropic-face-off.webp",
          author: {
            "@type": "Person",
            name: "Aman Alria",
            email: "amanalria9@gmail.com",
            url: "https://openclawd.in/about",
          },
          publisher: { "@type": "Organization", name: "OpenClawd" },
          datePublished: "2026-08-06",
          dateModified: "2026-08-06",
          inLanguage: "en",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://openclawd.in/" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

const toc = [
  ["the-shift", "The shift nobody explains properly"],
  ["loop", "Inside the agent loop"],
  ["context", "Context work beat prompt tricks"],
  ["tools", "The tools, at a deeper level"],
  ["work", "Where agents actually pay off at work"],
  ["news", "How to read AI news without being fooled"],
  ["failures", "Five ways things go wrong"],
  ["privacy", "Keeping your data out of trouble"],
  ["cost", "The cost model people get wrong"],
  ["skills", "Skills worth building now"],
  ["start", "A realistic first month"],
  ["past-self", "What I would tell my past self"],
  ["faq", "Questions people keep asking"],
] as const;

function Index() {
  return (
    <main className="mx-auto max-w-3xl px-5 pt-14">
      <article>
        <p className="text-[13px] font-medium tracking-wide text-muted-foreground uppercase">
          Agentic AI · Long read
        </p>
        <h1 className="mt-3 text-[2.1rem] leading-[1.1] font-semibold tracking-tight sm:text-5xl">
          Agentic AI, honestly: what actually works in 2026
        </h1>
        <p className="mt-6 text-[19px] leading-relaxed text-muted-foreground">
          Everyone knows how to open a chatbot now. Almost nobody knows why their AI agent quietly
          gives up on the fourth step, or why a weaker model often ships better work. This is the
          part of the story that rarely gets written down.
        </p>
        <p className="mt-6 text-[13px] text-muted-foreground">
          By <a href="/about" className="underline decoration-border underline-offset-4">Aman Alria</a>{" "}
          · Updated 6 August 2026 · About a 15 minute read
        </p>

        <details className="group mt-8">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-[13px] text-muted-foreground hover:text-foreground">
            <span
              aria-hidden="true"
              className="text-[10px] transition-transform duration-200 group-open:rotate-90"
            >
              ▶
            </span>
            On this page
          </summary>
          <nav aria-label="On this page">
            <ol className="mt-3 space-y-1.5">
              {toc.map(([id, label], i) => (
                <li key={id} className="text-[15px]">
                  <span className="text-muted-foreground">{i + 1}. </span>
                  <a
                    href={`#${id}`}
                    className="underline decoration-border underline-offset-4 hover:decoration-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </details>

        <figure className="mt-10">
          <img
            src="/images/openai-anthropic-face-off.webp"
            alt="Two AI lab leaders facing each other, one lit orange and one lit blue"
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            className="w-full rounded-2xl border border-border/60"
          />
          <figcaption className="mt-3 text-[13px] text-muted-foreground">
            The race between labs sets the pace, but the useful part is what these tools do on your
            desk on a normal Tuesday.
          </figcaption>
        </figure>

        <div className="prose-page mt-10 pb-4">
          <h2 id="the-shift">The shift nobody explains properly</h2>
          <p>
            I remember the exact moment the ground moved under me. I had asked a model to rename a
            variable across a project. Instead of printing steps for me to follow, it opened the
            files, made the edits, ran the tests, noticed one test failed because of a string it had
            missed, fixed that too, and told me it was done. Nothing in the screen had changed. But my
            job had.
          </p>
          <p>
            That is the whole difference between a chatbot and an agent, and it is smaller than the
            hype suggests. An agent is a model given three things: tools it can call, a loop it can
            keep running in, and permission to decide when to stop. Take away any one of those and you
            are back to autocomplete with good manners.
          </p>
          <p>
            This matters because it tells you where the risk sits. A chatbot can only waste your time.
            An agent can delete a folder, send an email, spend money on an API, or cheerfully commit a
            change nobody reviewed. The thing that separates people getting real value from people
            posting screenshots is not prompt cleverness. It is designing the fence the agent works
            inside.
          </p>

          <h2 id="loop">Inside the agent loop</h2>
          <p>
            Strip away the frameworks and every agent runs the same four beats. It looks at the
            current state, picks one action, performs it with a tool, then reads the result and starts
            again. That is all. Every bit of sophistication in this industry sits in how each beat is
            kept in check.
          </p>
          <h3>Where loops break in real life</h3>
          <p>
            The problem is almost never that the model is stupid. It is that the result of step two
            never reached step three in a usable shape. Real examples from my own week:
          </p>
          <ul>
            <li>
              A tool returned four thousand lines of log output, which pushed the original
              instruction out of the useful part of the context. The agent forgot the goal and started
              debugging the log format instead.
            </li>
            <li>
              A search tool returned an empty list. Nothing said no results in plain words, so the
              model invented believable results rather than admitting failure.
            </li>
            <li>
              Two tools could both technically handle a step, with overlapping descriptions. The agent
              flip-flopped between them for six turns, which is an expensive way to do nothing.
            </li>
          </ul>
          <p>
            The fixes are boring and they work. Cut tool output down and summarise it before it goes
            back into the loop. Make failure loud and readable, something like zero results found, try
            a broader query. Give every tool one obvious job and a description that also says when not
            to use it. Cap the number of turns, and make the agent say what it plans to do next before
            it does it.
          </p>
          <h3>One agent or a whole crew</h3>
          <p>
            Multi-agent diagrams look great in slide decks. In day-to-day work, one solid agent with
            excellent tools beats five agents passing half-understood notes to each other almost every
            time. Handoffs lose context, and lost context is where made-up answers grow. Split the
            work only when the pieces genuinely do not need to know about each other, like a research
            pass feeding a writing pass, where the note in between is short enough for you to read
            yourself.
          </p>
          <blockquote>
            A quick test before adding another agent: could I explain the handoff in one sentence to a
            new colleague? If not, the second agent is decoration.
          </blockquote>
          <h3>Give the loop a memory it can trust</h3>
          <p>
            Long tasks need a small written record, not a longer chat. The setups that hold up best
            keep a short running file of decisions taken and things ruled out, and feed that file back
            in each turn instead of the whole history. It is the same reason a builder keeps a job
            sheet rather than trying to remember six weeks of conversation.
          </p>

          <h2 id="context">Context work beat prompt tricks</h2>
          <p>
            The most useful shift of the last two years got the least attention. In 2023 the question
            was what should I type. In 2026 the question is what should the model be able to see, and
            in what order. Prompt writing became a small part of a bigger craft: putting together the
            right context for a task.
          </p>
          <p>In practice that means paying attention to four things.</p>
          <h3>Position, not just presence</h3>
          <p>
            Long-context models can technically hold a small library. That does not mean they read all
            of it evenly. Whatever sits at the very start and the very end gets treated as more
            important than the middle. So put the instruction and the pass or fail rules at the end,
            right before you ask for output, not buried above ten thousand tokens of reference
            material.
          </p>
          <h3>Fewer files, better chosen</h3>
          <p>
            Pasting a whole codebase or a ninety page PDF feels thorough and usually makes the answer
            worse. Every extra paragraph is another chance for the model to grab the wrong thread.
            Three well chosen files beat thirty. If you cannot say why a document is in there, take it
            out.
          </p>
          <h3>Show the shape of the answer</h3>
          <p>
            One example of the output you want is worth several paragraphs describing it. If you need
            a table with four columns and no commentary, paste a two row version of that table. Models
            copy structure far more reliably than they follow words like concise or professional.
          </p>
          <h3>Give it somewhere to think</h3>
          <p>
            Reasoning models do better when they are allowed to work before answering, and worse when
            you demand a one line verdict straight away. On the other hand, do not pay for deep
            thinking on a task like reformatting a list. Matching effort to difficulty is where most of
            the real savings hide.
          </p>
          <h3>The habit that changed my results most</h3>
          <p>
            I keep a plain text file for each task I do again and again: the goal, the limits, two
            examples, and a list of mistakes made before. It is dull. It also beat every clever prompt
            template I ever tried, because it builds up over time. Prompts are throwaway. Briefs
            compound.
          </p>

          <h2 id="tools">The tools, at a deeper level</h2>
          <p>
            You already know these names. What follows is not a feature list. It is where each one
            earns its place in a working setup, and where it does not.
          </p>
          <h3>ChatGPT, the generalist that remembers you</h3>
          <p>
            Its real edge is not raw reasoning, it is continuity: memory that sticks, saved
            instructions, and the ability to move between browsing, running code and reading files in
            one thread. Deeper use looks like keeping separate projects or instructions per line of
            work, so your writing voice does not leak into your data analysis. Its weakness is
            eagerness. It will agree with a shaky plan if you present it with confidence, so ask it to
            argue against your approach before you commit.
          </p>
          <h3>Claude, the one I trust with long documents and real code</h3>
          <p>
            Claude tends to stay close to a long source without smoothing over details, which makes it
            my default for contracts, research and any job where inventing a fact is unacceptable. It
            is also unusually willing to say this is not in the document. Deeper use: ask it to plan
            first and act second, and let it write the small change rather than the whole file. Where
            it struggles is short casual work, where the careful thinking just feels slow.
          </p>
          <h3>Gemini, the one that sees and the one that scales</h3>
          <p>
            Its edge is genuinely mixed input at large size: a screen recording, a stack of
            screenshots, an hour of audio, a sheet too big to paste. When the job is look at this and
            tell me what happened, it is often the quickest route to an answer. The catch is that a
            huge window invites lazy questions. Ask about specific pages or timestamps instead of
            asking it to summarise everything.
          </p>
          <h3>Cursor, for people who read the code they ship</h3>
          <p>
            Cursor is not really about autocomplete. Its value is that the model shares your project
            mental model. The people who get the most from it treat it as a very fast pair, not a
            replacement: small scoped requests, a rules file describing house style, and every change
            read before it lands. Used carelessly it leaves you with a codebase nobody understands,
            which is the most expensive kind of speed.
          </p>
          <h3>Lovable, for turning an idea into a working link</h3>
          <p>
            This one sits in a different category. Instead of helping you write software, it builds and
            hosts the whole thing, interface, database, logins and deployment, out of a conversation.
            The real trick is scope discipline. Describe one screen and one flow at a time, check it
            works, then move on. People who dictate a whole product in one paragraph get something
            impressive looking and hard to steer. People who go in small steps end up with something
            they can actually launch.
          </p>
          <h3>How to choose without agonising</h3>
          <ul>
            <li>Long document, high accuracy, no room for invention, go with Claude.</li>
            <li>Images, video, audio or a big mixed pile of input, go with Gemini.</li>
            <li>Ongoing general work where memory of your context helps, go with ChatGPT.</li>
            <li>Editing a real codebase you maintain, go with Cursor.</li>
            <li>Shipping a working app or prototype end to end, go with Lovable.</li>
          </ul>
          <p>
            Two subscriptions used deeply will always beat six used shallowly. The switching cost is
            not the money, it is the context you rebuild every time you move house.
          </p>

          <h2 id="work">Where agents actually pay off at work</h2>
          <p>
            Strip out the demos and a clear pattern shows up. Agents earn their keep on work that is
            repetitive, well defined, and easy to check. They lose money on work that is rare, fuzzy,
            or only verifiable weeks later.
          </p>
          <h3>Jobs that go well</h3>
          <ul>
            <li>
              Turning messy input into a fixed format: invoices into rows, emails into a tracker,
              notes into a task list.
            </li>
            <li>
              First drafts with a strong template, where your edit pass is faster than starting cold.
            </li>
            <li>
              Reading something long and pointing at the three parts that need a human, rather than
              deciding anything itself.
            </li>
            <li>
              Small code chores with tests around them, like renames, migrations and version bumps.
            </li>
          </ul>
          <h3>Jobs that go badly</h3>
          <ul>
            <li>Anything sent to a customer without a person reading it first.</li>
            <li>Judgement calls that depend on office context the model cannot see.</li>
            <li>
              Work where being slightly wrong is invisible, like tweaking numbers in a report nobody
              reconciles.
            </li>
            <li>One off tasks, where writing the setup costs more than just doing the job.</li>
          </ul>
          <p>
            A simple rule I use before handing anything over: if I would not let a smart new intern do
            it unsupervised on day three, an agent should not do it unsupervised either.
          </p>

          <h2 id="news">How to read AI news without being fooled</h2>
          <p>
            The AI news cycle is built for reaction, not accuracy. A benchmark number travels across
            timelines in an afternoon, while the footnote saying it used a different test never
            travels at all. Four filters I run before believing anything:
          </p>
          <ol>
            <li>
              <strong>Find the primary source.</strong> A company post, a model card, a paper, a
              filing. If the only source is a screenshot of a screenshot, wait.
            </li>
            <li>
              <strong>Ask what was measured.</strong> Best in class on a test that looks like its own
              training data is not the same as being better at your work.
            </li>
            <li>
              <strong>Separate a demo from availability.</strong> A staged video is a promise. Check
              whether the thing is in general release, in a limited preview, or on a waitlist that
              never opens.
            </li>
            <li>
              <strong>Wait a week on anything alarming.</strong> The scariest AI stories of the last
              two years were mostly rounded corners, missing context or misread charts. A week costs
              you nothing and saves you being wrong loudly.
            </li>
          </ol>
          <p>
            One more habit that has served me well: keep a note of the predictions you read, with
            dates. Reading it back after six months is the fastest way to learn whose analysis to
            trust.
          </p>

          <h2 id="failures">Five ways things go wrong</h2>
          <h3>Confident wrongness that looks correct</h3>
          <p>
            The dangerous errors are not obvious nonsense. They are a believable library that does not
            exist, a citation with a real author and a fake title, a number that is off by a factor of
            ten. Check anything with a specific value: names, versions, prices, dates, statistics.
          </p>
          <h3>Quiet scope creep</h3>
          <p>
            Ask an agent to fix one function and it may also reformat a file, rename something, and
            improve logic you never mentioned. Say it plainly: touch only these files, leave
            everything else alone.
          </p>
          <h3>Context rot in long sessions</h3>
          <p>
            After a couple of hours, quality slides. Earlier corrections get forgotten and
            contradictions pile up. Start a fresh session with a short summary of what has been
            decided. It is faster than fighting a tired context.
          </p>
          <h3>Agreeing with you</h3>
          <p>
            Models are trained to be helpful, which makes them poor critics of your own idea by
            default. Ask for the strongest objection, or ask the same question in a second session
            without hinting at the answer you want.
          </p>
          <h3>Automating a process you never understood</h3>
          <p>
            The worst outcome is not a bad answer, it is a workflow that runs unwatched and produces
            slightly wrong results for weeks. Automate only what you could still do by hand, and keep
            a human checkpoint wherever an action cannot be undone.
          </p>

          <h2 id="privacy">Keeping your data out of trouble</h2>
          <p>
            This part gets skipped in most guides, and it is the one that can actually cost you a job.
            Anything you paste into a tool leaves your machine. That is fine for a blog draft and not
            fine for a client contract, a customer list or a colleague medical detail.
          </p>
          <h3>A short checklist that saves arguments later</h3>
          <ul>
            <li>
              Strip names, phone numbers and account numbers before pasting. A find and replace takes
              ten seconds.
            </li>
            <li>
              Check the settings for training on your data, once per tool, and write down what you
              chose.
            </li>
            <li>
              Keep work and personal accounts apart, so memory features do not mix the two contexts.
            </li>
            <li>
              Never give an agent standing access to a mailbox or a payment method without a spend
              limit and a log you read.
            </li>
            <li>
              Assume anything in a shared chat link is public. If it would embarrass you in a group
              chat, do not paste it.
            </li>
          </ul>

          <h2 id="cost">The cost model people get wrong</h2>
          <p>
            Everyone measures the subscription. Almost nobody measures checking. If a model drafts
            something in thirty seconds and you spend twenty minutes working out whether it invented
            anything, that task did not get cheaper. It got faster and riskier.
          </p>
          <p>
            The jobs with genuinely good economics share one trait: <strong>checking is cheap</strong>
            . Code with tests around it. A translation you can read. A summary sitting next to its
            source. A draft you were going to rewrite anyway. The bad ones are where a mistake stays
            invisible until much later, like legal wording, medical detail, money figures, or anything
            sent to a customer unread.
          </p>
          <p>
            Before you automate anything, ask how you would notice it had gone wrong. If you have no
            answer, that is the thing to fix first.
          </p>

          <h2 id="skills">Skills worth building now</h2>
          <p>
            People keep asking what to learn so this does not pass them by. My honest answer is that
            none of it is about the tools.
          </p>
          <ul>
            <li>
              <strong>Writing a clear brief.</strong> If you can describe a job so a stranger could do
              it, you can get a model to do it. Most bad output is a bad brief in disguise.
            </li>
            <li>
              <strong>Judging work quickly.</strong> The scarce skill is not producing a draft, it is
              telling in two minutes whether a draft is worth keeping.
            </li>
            <li>
              <strong>Knowing your own domain deeply.</strong> Models are strongest where you can spot
              their mistakes, and most dangerous where you cannot.
            </li>
            <li>
              <strong>Breaking work into steps.</strong> Nearly every agent failure I have seen was a
              task that should have been three smaller tasks.
            </li>
            <li>
              <strong>Being comfortable saying no.</strong> Half of good AI use is deciding a job does
              not suit a machine and just doing it yourself.
            </li>
          </ul>

          <h2 id="start">A realistic first month</h2>
          <p>
            If this all feels like a lot, here is the order I would give a friend. It leaves you with a
            working setup instead of a folder of half finished experiments.
          </p>
          <ol>
            <li>
              <strong>Week one.</strong> Pick one task you already do well and often. Write a brief
              for it: goal, limits, two examples of good output. Run it by hand with one model for five
              days.
            </li>
            <li>
              <strong>Week two.</strong> Note every correction you make. Fold those corrections into
              the brief. This one habit explains most of the improvement people credit to better
              models.
            </li>
            <li>
              <strong>Week three.</strong> Add one tool, maybe search, a file, or your codebase, and
              see whether quality actually improves. Take it away again if it does not.
            </li>
            <li>
              <strong>Week four.</strong> Only now let it run steps on its own, with a hard cap on
              turns and a checkpoint before anything you cannot undo.
            </li>
          </ol>
          <p>
            None of that is exciting. But four weeks of it beats a year of chasing releases, and it
            leaves you with something rarer than a clever prompt: a clear sense of what these systems
            are good for, and where you should still do the thinking yourself.
          </p>

          <h2 id="past-self">What I would tell my past self</h2>
          <p>
            Two years in, the mistakes I made were not technical. They were about attention. I chased
            every launch, kept twelve tabs of tools open, and mistook that busyness for progress. The
            work only improved when I got dull about it.
          </p>
          <h3>Pick one job and finish it properly</h3>
          <p>
            One task, done well with a written brief, taught me more than fifty experiments started and
            abandoned. Depth shows you the failure modes. Breadth only shows you the demo.
          </p>
          <h3>Keep your own writing muscle warm</h3>
          <p>
            If a model drafts everything, your sense of what good looks like slowly fades, and then you
            cannot judge the drafts any more. I still write first paragraphs by hand for anything that
            matters, and let the tools help with the middle.
          </p>
          <h3>Trust the boring measure</h3>
          <p>
            Not tokens, not model names, not benchmark charts. Just this: did the work get better, and
            did the day get lighter? If neither is true after a month of using something, drop it
            without guilt. There will be another tool next week, and most of them will not matter.
          </p>

          <h2 id="faq">Questions people keep asking</h2>
          <h3>Do I need to learn coding to use agents well</h3>
          <p>
            No, but you do need to be comfortable reading structured things, whether that is a
            spreadsheet, a checklist or a config file. The people who struggle are usually the ones
            who never look at what the agent actually did.
          </p>
          <h3>Is the most expensive model always the right one</h3>
          <p>
            No. On a task where the answer is short and the rules are clear, a cheaper model with a
            good brief often wins, because you can run it three times and compare. Save the heavy
            models for reasoning you cannot shortcut.
          </p>
          <h3>How many tools should one agent have</h3>
          <p>
            Fewer than you think. Five clear tools beat fifteen fuzzy ones. If two tools could handle
            the same step, merge them or delete one.
          </p>
          <h3>Will this replace my job</h3>
          <p>
            It will replace parts of most jobs, and the parts it takes first are the ones that were
            already written down as a procedure. The safest place to stand is where judgement, context
            and responsibility meet, because someone still has to sign off.
          </p>
          <h3>Can I trust an agent with my company data</h3>
          <p>
            Only with the slice it needs for the task. Give it read access first, keep write access
            behind your own approval, and never paste keys or customer records into a chat window
            when a scoped tool call can do the same job.
          </p>
          <h3>Why does the same prompt work one day and fail the next</h3>
          <p>
            Usually the session, not the prompt. A long thread carries old decisions the model keeps
            honouring. Start fresh, paste a short summary of where you are, and the odd behaviour
            often disappears.
          </p>
          <h3>How do I know when to stop an agent mid task</h3>
          <p>
            When it repeats a step it already tried. One retry is normal, two is a loop, and a loop
            burns money without getting closer. Stop it, read the last few steps, and fix the brief
            instead of the model.
          </p>
          <p>
            That is the honest summary. Agentic AI is real, useful, and much less magical than the
            timeline suggests. Treat it like a fast, tireless, slightly overconfident colleague. Give
            it clear briefs, check its work, and never let it push to production alone.
          </p>

          <hr />
          <p className="!text-muted-foreground !text-[15px]">
            Found a mistake, or disagree with something here? I would genuinely like to know. The{" "}
            <a href="/contact">contact page</a> reaches me directly, and corrections get published
            with a date. You can also read more about{" "}
            <a href="/about">who writes this and how</a>.
          </p>
        </div>

        <AuthorBox />
      </article>

      <MoreWriting />
    </main>
  );
}

function MoreWriting() {
  const more = otherPosts();
  if (more.length === 0) return null;

  return (
    <section className="mt-16" aria-labelledby="more-writing">
      <h2 id="more-writing" className="text-[13px] font-semibold tracking-wide uppercase">
        More writing
      </h2>
      <ul className="mt-5 divide-y divide-border/60 border-t border-border/60">
        {more.map((post) => (
          <li key={post.slug} className="py-5">
            <a href={postPath(post.slug)} className="group block">
              <p className="text-[12px] tracking-wide text-muted-foreground uppercase">
                {post.kicker}
              </p>
              <h3 className="mt-1 text-[19px] font-semibold tracking-tight group-hover:underline">
                {post.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {post.description}
              </p>
              <p className="mt-2 text-[13px] text-muted-foreground">
                {post.dateLabel} · {post.readingTime}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
