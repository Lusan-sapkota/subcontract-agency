import Logo from "@/components/Logo";
import ContactForm from "@/components/ContactForm";
import Arrow from "@/components/Arrow";

const SERVICES = [
  {
    title: "Web platforms",
    body:
      "Customer portals, SaaS dashboards, internal tools, and full marketing sites built with modern stacks.",
  },
  {
    title: "Mobile apps",
    body:
      "Native-feeling iOS and Android apps — single codebase, fast iteration, real releases to stores.",
  },
  {
    title: "E-commerce",
    body:
      "Headless storefronts, Shopify extensions, and custom checkout flows tuned for conversion.",
  },
  {
    title: "Cloud & DevOps",
    body:
      "AWS / GCP / Vercel architecture, CI/CD, observability, and cost cleanup for growing products.",
  },
  {
    title: "AI & data",
    body:
      "LLM features, RAG pipelines, dashboards, and the boring data plumbing that makes them useful.",
  },
  {
    title: "Modernization",
    body:
      "Rewrites, migrations, and rescue missions for legacy codebases that have outgrown their original team.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "You brief us",
    body:
      "Send a short description of the project, the outcome you want, and any constraints. Five minutes, no forms to wrestle with.",
  },
  {
    n: "02",
    title: "We pick the team",
    body:
      "Within 48 hours we propose one or two pre-vetted partner teams — with relevant work, references, and a clear scope.",
  },
  {
    n: "03",
    title: "You choose & go",
    body:
      "You meet the team, agree terms, and start. We stay in the loop on quality and milestones — at no extra cost to you.",
  },
  {
    n: "04",
    title: "We earn on success",
    body:
      "Our fee is a small commission on delivered value. If the project doesn't ship, you don't pay our fee.",
  },
];

const PILLARS = [
  {
    title: "Pre-vetted, not random",
    body:
      "Every team on our bench has shipped real work, passed a technical review, and been reference-checked by us personally.",
  },
  {
    title: "Aligned incentives",
    body:
      "Commission on delivered value means we only get paid when the project actually lands. No retainers, no kickbacks from vendors.",
  },
  {
    title: "Plain English",
    body:
      "No inflated jargon, no padded quotes, no mystery line items. You see the team's rate, their scope, and our small fee.",
  },
  {
    title: "Real accountability",
    body:
      "We stay involved across the lifecycle — not just to hand off a name. If something goes sideways, we're the one making the call.",
  },
];

export default function Home() {
  return (
    <>
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-[var(--color-sand)]/60 bg-[var(--color-cream)]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl 2xl:max-w-[88rem] items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2.5">
            <Logo className="h-9 w-9" />
            <span className="font-display text-xl tracking-tight text-stone-900">
              Everest Ops
            </span>
          </a>
          <ul className="hidden items-center gap-7 text-sm text-stone-700 md:flex">
            <li>
              <a href="#how" className="hover:text-stone-950">
                How it works
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-stone-950">
                Services
              </a>
            </li>
            <li>
              <a href="#why" className="hover:text-stone-950">
                Why us
              </a>
            </li>
            <li>
              <a href="#process" className="hover:text-stone-950">
                Process
              </a>
            </li>
          </ul>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-[var(--color-cream)] transition hover:bg-stone-700"
          >
            Start a brief
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="grain relative overflow-hidden">
          <div className="mx-auto max-w-7xl 2xl:max-w-[88rem] px-6 pt-12 pb-20 sm:pt-20 sm:pb-28 2xl:pt-32 2xl:pb-40">
            {/* Top meta strip */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase tracking-widest text-stone-500">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand)]" />
                IT subcontracting
              </span>
              <span aria-hidden="true">·</span>
              <span>Remote operations</span>
              <span aria-hidden="true">·</span>
              <span>Success-based commission</span>
            </div>

            {/* Massive H1 */}
            <h1 className="display-xl mt-8 max-w-6xl lg:mt-10">
              Remote operations,
              <br />
              <span className="text-[var(--color-brand)]">real impact.</span>
            </h1>

            {/* 2-col split */}
            <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-16 2xl:gap-20">
              {/* Left: text + CTAs + stats */}
              <div className="lg:col-span-5">
                <p className="body-lg max-w-md text-stone-600">
                  Everest Ops is a subcontracting partner for companies that need
                  serious engineering firepower without hiring a vendor from a
                  cold list. We source the team, you keep the relationship —
                  and we only get paid when delivery lands.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-brand)] px-7 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-[var(--color-brand-2)]"
                  >
                    Send a brief
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                  <a
                    href="#how"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-900/10 bg-white/70 px-7 py-4 text-base font-semibold text-stone-900 transition hover:border-stone-900/25 hover:bg-white"
                  >
                    See how it works
                  </a>
                </div>
                <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-stone-900/10 pt-6 sm:gap-8">
                  <div>
                    <dt className="text-[10px] uppercase tracking-widest text-stone-500">
                      Response
                    </dt>
                    <dd className="mt-1 font-display text-xl text-stone-900 2xl:text-2xl">
                      &lt; 24h
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-widest text-stone-500">
                      Teams
                    </dt>
                    <dd className="mt-1 font-display text-xl text-stone-900 2xl:text-2xl">
                      40+
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-widest text-stone-500">
                      Shipped
                    </dt>
                    <dd className="mt-1 font-display text-xl text-stone-900 2xl:text-2xl">
                      120+
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right: live operations dashboard */}
              <div className="lg:col-span-7">
                <div className="relative">
                  {/* Main operations card */}
                  <div className="clay p-6 2xl:p-8">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs uppercase tracking-wider text-stone-500">
                          Live operations
                        </div>
                        <div className="mt-1 display-md text-stone-900">
                          Across 4 timezones
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-leaf)]/15 px-2.5 py-1 text-xs font-medium text-[var(--color-leaf)]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-leaf)]" />
                        6 active
                      </div>
                    </div>

                    <div className="mt-6 space-y-2.5">
                      {[
                        { name: "Marketplace · web + mobile", team: "EU", status: "Build", progress: 62, color: "var(--color-brand)" },
                        { name: "Internal CRM v2", team: "LATAM", status: "Ship", progress: 94, color: "var(--color-leaf)" },
                        { name: "AI assistant · RAG", team: "APAC", status: "Spec", progress: 18, color: "var(--color-clay)" },
                        { name: "Payment gateway", team: "US", status: "Build", progress: 41, color: "var(--color-brand)" },
                      ].map((p) => (
                        <div
                          key={p.name}
                          className="flex items-center gap-3 rounded-xl bg-[var(--color-cream-2)]/50 p-3 sm:p-3.5"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-medium text-stone-900">
                              {p.name}
                            </div>
                            <div className="mt-0.5 text-xs text-stone-500">
                              {p.team} · {p.status}
                            </div>
                          </div>
                          <div className="hidden h-1.5 w-28 overflow-hidden rounded-full bg-[var(--color-sand)] sm:block">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${p.progress}%`, background: p.color }}
                            />
                          </div>
                          <div className="w-10 text-right font-display text-sm text-stone-700">
                            {p.progress}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Floating "Today" card */}
                  <div className="clay-soft absolute -right-4 -top-4 hidden w-56 flex-col gap-2 p-4 lg:flex">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                      Today
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl text-stone-900">3</span>
                      <span className="text-xs text-stone-600">proposals sent</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl text-[var(--color-leaf)]">1</span>
                      <span className="text-xs text-stone-600">team matched</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl text-[var(--color-brand)]">1</span>
                      <span className="text-xs text-stone-600">kickoff scheduled</span>
                    </div>
                  </div>

                  {/* Floating "Activity" card */}
                  <div className="clay-soft absolute -bottom-6 -left-6 hidden w-64 items-center gap-3 p-4 lg:flex">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-leaf)]/15 text-[var(--color-leaf)]">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                        2m ago
                      </div>
                      <div className="truncate text-sm text-stone-900">
                        Team matched for Helix
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-t border-[var(--color-sand)]/60 bg-[var(--color-cream-2)]/40">
          <div className="mx-auto max-w-7xl 2xl:max-w-[88rem] px-6 py-24 sm:py-28 2xl:py-36">
            <header className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-widest text-[var(--color-brand)]">
                  How it works
                </p>
                <p className="body-lg mt-3 max-w-md text-stone-600">
                  We sit between you and the IT companies we know. We bring the
                  trust, the context, and the matchmaking — and we disappear
                  from your contract once the team is in motion.
                </p>
              </div>
              <h2 className="display-md text-stone-900 text-balance lg:col-span-7">
                The shortest path between a brief and a delivered project.
              </h2>
            </header>

            <div className="mt-14 grid gap-5 sm:gap-6 2xl:gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <div key={s.n} className="clay p-6 2xl:p-8">
                  <div className="font-display text-3xl 2xl:text-4xl text-[var(--color-brand)]">
                    {s.n}
                  </div>
                  <div className="mt-3 display-md text-stone-900">
                    {s.title}
                  </div>
                  <p className="mt-2 text-sm 2xl:text-base leading-relaxed text-stone-600">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="grain">
          <div className="mx-auto max-w-7xl 2xl:max-w-[88rem] px-6 py-24 sm:py-28 2xl:py-36">
            <header className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-widest text-[var(--color-brand)]">
                  What we ship
                </p>
                <p className="body-lg mt-3 max-w-md text-stone-600">
                  Anything software, basically. These are the categories we
                  source for most often — but if your project is unusual, that's
                  the kind we like.
                </p>
              </div>
              <h2 className="display-md text-stone-900 text-balance lg:col-span-7">
                The work our partner teams are best at.
              </h2>
            </header>

            <div className="mt-12 grid gap-5 sm:gap-6 2xl:gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <div key={s.title} className="clay-soft p-6 2xl:p-8">
                  <div className="display-md text-stone-900">
                    {s.title}
                  </div>
                  <p className="mt-2 text-sm 2xl:text-base leading-relaxed text-stone-600">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why us */}
        <section id="why" className="border-t border-[var(--color-sand)]/60 bg-[var(--color-cream-2)]/40">
          <div className="mx-auto max-w-7xl 2xl:max-w-[88rem] px-6 py-24 sm:py-28 2xl:py-36">
            <header className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-widest text-[var(--color-brand)]">
                  Why us
                </p>
              </div>
              <h2 className="display-md text-stone-900 text-balance lg:col-span-7">
                A partner, not a marketplace.
              </h2>
            </header>

            <div className="mt-12 grid gap-5 sm:gap-6 2xl:gap-8 md:grid-cols-2">
              {PILLARS.map((p) => (
                <div key={p.title} className="clay p-7 2xl:p-10">
                  <div className="flex items-start gap-4">
                    <span className="mt-2 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-brand)]" />
                    <div>
                      <div className="display-md text-stone-900">
                        {p.title}
                      </div>
                      <p className="mt-2 text-sm 2xl:text-base leading-relaxed text-stone-600">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process timeline */}
        <section id="process" className="grain">
          <div className="mx-auto max-w-7xl 2xl:max-w-[88rem] px-6 py-24 sm:py-28 2xl:py-36">
            <header className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-widest text-[var(--color-brand)]">
                  Process
                </p>
              </div>
              <h2 className="display-md text-stone-900 text-balance lg:col-span-7">
                From your first message to first commit in days, not months.
              </h2>
            </header>

            <ol className="mt-12 grid gap-4 2xl:gap-6 lg:grid-cols-4 lg:items-stretch">
              {[
                { day: "Day 0", title: "Brief received", body: "You send the project, constraints, and timeline." },
                { day: "Day 1–2", title: "Team shortlist", body: "We propose 1–2 partner teams with relevant work." },
                { day: "Day 3–5", title: "Intro & kickoff", body: "You meet, agree terms, and sign with the team." },
                { day: "Day 5+", title: "Build", body: "Sprints begin. We stay involved on quality." },
              ].map((item, i, arr) => (
                <li key={item.title} className="clay-soft relative p-6 2xl:p-8">
                  <div className="text-xs font-medium uppercase tracking-wider text-[var(--color-brand)]">
                    {item.day}
                  </div>
                  <div className="mt-2 display-md text-stone-900">
                    {item.title}
                  </div>
                  <p className="mt-2 text-sm 2xl:text-base text-stone-600">{item.body}</p>
                  {i < arr.length - 1 && (
                    <Arrow className="absolute -right-3 top-1/2 hidden h-3 w-10 -translate-y-1/2 text-stone-300 lg:block" />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-[var(--color-sand)]/60 bg-[var(--color-cream-2)]/40">
          <div className="mx-auto max-w-7xl 2xl:max-w-[88rem] px-6 py-24 sm:py-28 2xl:py-36">
            <header className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-widest text-[var(--color-brand)]">
                  Start a brief
                </p>
                <p className="body-lg mt-3 max-w-md text-stone-600">
                  A few lines is enough. We'll get back within one business day
                  with next steps — and a shortlist of partner teams if it's a
                  fit.
                </p>
              </div>
              <h2 className="display-md text-stone-900 text-balance lg:col-span-7">
                Tell us about the project.
              </h2>
            </header>

            <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16 2xl:gap-20">
              <div className="lg:col-span-5">
                <ul className="space-y-4 text-sm 2xl:text-base text-stone-700">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand)]" />
                    <span>
                      <span className="font-semibold text-stone-900">No obligations.</span>{" "}
                      Shortlist is free, contract is direct with the team.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand)]" />
                    <span>
                      <span className="font-semibold text-stone-900">NDA on request.</span>{" "}
                      Available before any sensitive details are shared.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand)]" />
                    <span>
                      <span className="font-semibold text-stone-900">Success-based.</span>{" "}
                      Commission on delivered value — you only pay if the project ships.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                <div className="clay p-6 sm:p-8 2xl:p-10">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-sand)]/60 bg-[var(--color-cream)]">
        <div className="mx-auto flex max-w-7xl 2xl:max-w-[88rem] flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <Logo className="h-7 w-7" />
            <span className="font-display text-lg text-stone-900">Everest Ops</span>
            <span className="ml-2 text-sm text-stone-500">
              · Remote operations, real impact.
            </span>
          </div>
          <div className="text-sm text-stone-500">
            © {new Date().getFullYear()} Everest Ops. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
