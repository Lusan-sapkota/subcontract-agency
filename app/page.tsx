import Logo from "@/components/Logo";
import ContactForm from "@/components/ContactForm";
import Marquee from "@/components/Marquee";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "How it works" },
  { href: "#voices", label: "Voices" },
  { href: "#contact", label: "Contact" },
];

const METRICS = [
  { value: "72h", label: "Average shortlist" },
  { value: "18+", label: "Countries covered" },
  { value: "91%", label: "Success rate" },
];

const STAT_TICKER = [
  "Direct contracts",
  "Senior-only",
  "Vetted teams",
  "No upfront fees",
  "Editorial sourcing",
  "1–2 curated matches",
  "Weeks, not months",
];

const SERVICES = [
  {
    no: "01",
    title: "Product Squads",
    description:
      "Senior teams for launches, roadmap acceleration, and product builds that ship.",
    bullets: ["Design + Engineering", "Embedded delivery", "Weekly demos"],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    no: "02",
    title: "Platform Modernization",
    description:
      "Migrations, replatforms, technical debt cleanup, and infrastructure work done right.",
    bullets: ["Cloud migrations", "Architecture review", "Performance work"],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.6" />
        <rect x="14" y="3" width="7" height="7" rx="1.6" />
        <rect x="14" y="14" width="7" height="7" rx="1.6" />
        <rect x="3" y="14" width="7" height="7" rx="1.6" />
        <path d="M10 6.5h4M10 17.5h4M6.5 10v4M17.5 10v4" />
      </svg>
    ),
  },
  {
    no: "03",
    title: "AI & Data",
    description:
      "Applied AI, workflow automation, and data tools that actually make it to production.",
    bullets: ["LLM workflows", "Data pipelines", "Production AI"],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    ),
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Share the brief",
    description: "Tell us what you're building, timeline, and constraints.",
  },
  {
    step: "02",
    title: "Review matches",
    description: "Get 1-2 curated, senior teams that fit your needs.",
  },
  {
    step: "03",
    title: "Meet directly",
    description: "Talk to delivery leads and shape the engagement together.",
  },
  {
    step: "04",
    title: "Build & ship",
    description: "We stay available for quality and support after kickoff.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "They made the search feel editorial, not transactional. We got two sharp options and started quickly.",
    author: "Mina Patel",
    role: "COO, Northstar Commerce",
    initials: "MP",
  },
  {
    quote:
      "They understood the technical shape before introducing anyone. Saved us weeks of noise.",
    author: "Hannah Doyle",
    role: "VP Product, Ledger Grid",
    initials: "HD",
  },
  {
    quote:
      "It felt like a studio recommendation, not a vendor list. The first team we met is still with us.",
    author: "Theo Marchetti",
    role: "Founder, Folio Labs",
    initials: "TM",
  },
  {
    quote:
      "Quality bar is the highest we've seen. No resumes thrown over the fence.",
    author: "Priya Anand",
    role: "CTO, Brightline Health",
    initials: "PA",
  },
  {
    quote:
      "We had a rescue in progress and a clear answer within the week.",
    author: "Daniel Okafor",
    role: "Engineering Director, Mosaic",
    initials: "DO",
  },
];

const PROMISES = [
  "Direct contracts with delivery teams",
  "Senior-only, vetted matches",
  "Success-based, no upfront fees",
];

function ArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  );
}

function Check({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 header-shell">
        <div className="container-wide py-5">
          <nav className="grid grid-cols-3 items-center gap-6">
            <a href="#top" className="flex items-center gap-3 group justify-self-start">
              <Logo className="h-10 w-10 transition-transform duration-300 group-hover:rotate-3" />
              <span className="font-display text-xl tracking-tight text-[var(--color-ink)]">
                Everest
              </span>
            </a>

            <ul className="hidden md:flex items-center gap-8 text-[0.92rem] text-[var(--color-mute)] justify-self-center">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[var(--color-ink)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn btn-primary btn-sm btn-no-stretch justify-self-end">
              Start a brief
              <ArrowRight />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero — side-by-side editorial cover */}
        <section className="section pt-20 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
          {/* Ambient orbs */}
          <div className="orb orb-amber w-[26rem] h-[26rem] -top-24 -left-24" />
          <div className="orb orb-sage w-[20rem] h-[20rem] top-1/3 -right-24" />
          <div className="orb orb-cream w-[28rem] h-[28rem] bottom-[-10rem] left-1/3" />

          <div className="container-wide">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
              {/* Left: editorial copy */}
              <div className="lg:col-span-7 relative">
                <div className="kicker mb-7">A studio for senior software teams</div>

                <h1 className="text-[clamp(2.6rem,6.2vw,5.4rem)] leading-[1.02] font-normal tracking-[-0.03em] mb-8">
                  Find the software team your roadmap{" "}
                  <span className="text-gradient-static italic">actually</span>{" "}
                  needs.
                </h1>

                <p className="text-lg lg:text-xl text-[var(--color-mute)] max-w-xl leading-relaxed mb-10">
                  Match with vetted senior teams for product builds, modernization,
                  and rescue projects — without the noise.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-12">
                  <a href="#contact" className="btn btn-primary text-base">
                    Start a brief
                    <ArrowRight />
                  </a>
                  <a href="#services" className="btn btn-secondary text-base">
                    See services
                  </a>
                </div>

                <div className="flex items-center gap-5 text-sm text-[var(--color-mute)]">
                  <div className="flex -space-x-2">
                    {["MP", "HD", "TM", "PA"].map((i) => (
                      <div key={i} className="avatar w-8 h-8 text-[0.7rem]">
                        {i}
                      </div>
                    ))}
                  </div>
                  <p>
                    <span className="text-[var(--color-ink)] font-medium">
                      120+ teams
                    </span>{" "}
                    matched this quarter
                  </p>
                </div>
              </div>

              {/* Right: editorial spread card */}
              <div className="lg:col-span-5 relative">
                <div className="clay p-7 lg:p-8 relative overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[var(--color-accent-soft)] blur-2xl opacity-70" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-6">
                      <span className="kicker">Issue №01 · Brief</span>
                      <span className="text-xs text-[var(--color-mute)] font-mono">
                        {new Date().getFullYear()}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl leading-tight mb-6">
                      Editorial sourcing,
                      <br />
                      <span className="italic text-[var(--color-accent)]">
                        built for builders.
                      </span>
                    </h3>

                    <hr className="divider-soft mb-6" />

                    <ul className="space-y-4">
                      {METRICS.map((m, i) => (
                        <li key={m.label} className="flex items-baseline justify-between gap-4">
                          <div className="flex items-baseline gap-3">
                            <span className="eyebrow-num text-base">
                              0{i + 1}
                            </span>
                            <span className="font-display text-3xl text-[var(--color-ink)]">
                              {m.value}
                            </span>
                          </div>
                          <span className="text-sm text-[var(--color-mute)] text-right">
                            {m.label}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 pt-6 border-t border-dashed border-[var(--color-line-strong)] flex items-center justify-between">
                      <span className="text-xs uppercase tracking-widest text-[var(--color-mute)]">
                        Avg. response
                      </span>
                      <span className="font-display italic text-[var(--color-accent)]">
                        under one business day
                      </span>
                    </div>
                  </div>
                </div>

                {/* Decorative offset card */}
                <div className="hidden lg:block absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl border border-dashed border-[var(--color-line-strong)] -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Ticker rail */}
        <section className="py-8 border-y border-[var(--color-line)] bg-[var(--color-surface-2)]/40">
          <div className="container-full">
            <Marquee speed="slow">
              {STAT_TICKER.map((t) => (
                <div
                  key={t}
                  className="flex items-center gap-4 px-8 whitespace-nowrap"
                >
                  <span className="text-[var(--color-accent)]">✦</span>
                  <span className="font-display text-xl text-[var(--color-ink-soft)]">
                    {t}
                  </span>
                </div>
              ))}
            </Marquee>
          </div>
        </section>

        {/* Services — editorial grid */}
        <section id="services" className="section">
          <div className="container-wide">
            <div className="grid lg:grid-cols-12 gap-10 mb-14">
              <div className="lg:col-span-5">
                <div className="kicker mb-5">What we do</div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
                  Services designed{" "}
                  <span className="italic text-[var(--color-accent)]">for speed</span>.
                </h2>
              </div>
              <div className="lg:col-span-6 lg:col-start-7 self-end">
                <p className="text-lg text-[var(--color-mute)] leading-relaxed">
                  Curated teams, direct contracts, and a model that keeps quality
                  high. Three lanes, one promise: senior people, on time, on
                  budget.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
              {SERVICES.map((service) => (
                <article key={service.title} className="clay p-7 lg:p-8 group">
                  <div className="flex items-start justify-between mb-8">
                    <div className="icon-plate">{service.icon}</div>
                    <span className="eyebrow-num text-2xl">{service.no}</span>
                  </div>

                  <h3 className="font-display text-2xl text-[var(--color-ink)] mb-3 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-[var(--color-mute)] leading-relaxed mb-7">
                    {service.description}
                  </p>

                  <ul className="space-y-2 pt-5 border-t border-dashed border-[var(--color-line-strong)]">
                    {service.bullets.map((b) => (
                      <li
                        key={b}
                        className="text-sm text-[var(--color-ink-soft)] flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-[var(--color-accent)]" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] group-hover:gap-3 transition-all"
                  >
                    Discuss this lane
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process — editorial timeline */}
        <section id="process" className="section bg-[var(--color-bg-2)]/60">
          <div className="container-wide">
            <div className="grid lg:grid-cols-12 gap-10 mb-14">
              <div className="lg:col-span-7">
                <div className="kicker mb-5">How it works</div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
                  Simple, fast,{" "}
                  <span className="italic text-[var(--color-accent)]">direct</span>.
                </h2>
              </div>
              <div className="lg:col-span-4 lg:col-start-9 self-end">
                <p className="text-[var(--color-mute)] leading-relaxed">
                  No endless interviews. Just the right matches, quickly — usually
                  inside a week from brief to first call.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {PROCESS.map((step, i) => (
                <div
                  key={step.step}
                  className="clay p-7 relative h-full flex flex-col"
                >
                  {i < PROCESS.length - 1 && (
                    <div className="process-line hidden lg:block" aria-hidden="true" />
                  )}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="step-circle">{step.step}</div>
                    <span className="eyebrow-num text-lg">step</span>
                  </div>
                  <h3 className="font-display text-xl text-[var(--color-ink)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--color-mute)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials — full-width gallery rail */}
        <section id="voices" className="section">
          <div className="container-wide mb-20 lg:mb-24">
            <div className="grid lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-7">
                <div className="kicker mb-5">Voices</div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
                  Proof in{" "}
                  <span className="italic text-[var(--color-accent)]">their own</span>{" "}
                  words.
                </h2>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-[var(--color-mute)] leading-relaxed">
                  Founders, COOs, and product leaders on what it was like to
                  work with Everest.
                </p>
              </div>
            </div>
          </div>

          <div className="container-full">
            <Marquee>
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.author}
                  className="clay p-7 w-[17rem] sm:w-[22rem] lg:w-[26rem] mx-3 flex-shrink-0"
                >
                  <svg
                    className="w-9 h-9 text-[var(--color-accent)] mb-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <blockquote className="quote-rule font-display text-xl leading-relaxed text-[var(--color-ink)] mb-6">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="flex items-center gap-3 pt-4 border-t border-dashed border-[var(--color-line-strong)]">
                    <div className="avatar">{t.initials}</div>
                    <div>
                      <div className="font-semibold text-[var(--color-ink)] text-sm">
                        {t.author}
                      </div>
                      <div className="text-xs text-[var(--color-mute)]">
                        {t.role}
                      </div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </Marquee>
          </div>

          {/* Secondary reverse row for editorial density */}
          <div className="container-full mt-5">
            <Marquee speed="slow" reverse>
              {TESTIMONIALS.map((t) => (
                <figure
                  key={`${t.author}-r`}
                  className="clay-dark rounded-[2rem] p-6 w-[16rem] sm:w-[20rem] mx-3 flex-shrink-0 flex flex-col"
                >
                  <svg
                    className="w-7 h-7 text-[var(--color-accent-2)] mb-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <blockquote className="font-display text-base leading-relaxed text-white/90 mb-5 flex-1">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <div className="avatar w-8 h-8 text-[0.7rem]">
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-white">
                        {t.author}
                      </div>
                      <div className="text-xs text-white/55">{t.role}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </Marquee>
          </div>
        </section>

        {/* CTA — claymorphic dark card */}
        <section className="section pt-8">
          <div className="container-wide">
            <div className="clay-dark rounded-[2.25rem] p-10 md:p-16 lg:p-20 relative overflow-hidden">
              <div className="orb orb-amber w-[22rem] h-[22rem] -top-24 -right-20 opacity-50" />
              <div className="orb orb-sage w-[18rem] h-[18rem] -bottom-24 -left-10 opacity-50" />

              <div className="relative grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-8">
                  <span className="kicker text-[var(--color-accent-2)]">
                    Ready to build?
                  </span>
                  <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] mt-5 text-white">
                    A short brief,{" "}
                    <span className="italic">senior matches</span>, in days.
                  </h2>
                  <p className="text-white/70 text-lg mt-5 max-w-xl">
                    Share your project and we&apos;ll get back with matches
                    within one business day.
                  </p>
                </div>
                <div className="lg:col-span-4 flex lg:justify-end">
                  <a
                    href="#contact"
                    className="btn btn-primary text-base bg-[var(--color-bg)] text-[var(--color-ink)] hover:bg-white"
                    style={{
                      background: "var(--color-bg)",
                      color: "var(--color-ink)",
                      boxShadow:
                        "0 12px 28px -12px rgba(0,0,0,0.5), 0 2px 6px -2px rgba(0,0,0,0.3)",
                    }}
                  >
                    Start your brief
                    <ArrowRight />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container-wide">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="kicker mb-5">Contact</div>
                <h2 className="text-4xl md:text-5xl lg:text-[3.6rem] leading-[1.05] mb-7">
                  Let&apos;s talk about your{" "}
                  <span className="italic text-[var(--color-accent)]">project</span>.
                </h2>
                <p className="text-lg text-[var(--color-mute)] leading-relaxed mb-10">
                  Tell us what you&apos;re building, who it is for, and what
                  success looks like. We&apos;ll come back with one or two senior
                  teams ready to start.
                </p>

                <ul className="space-y-4 mb-10">
                  {PROMISES.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-[var(--color-sage)]/15 text-[var(--color-sage)] flex items-center justify-center">
                        <Check className="w-4 h-4" />
                      </span>
                      <span className="text-[var(--color-ink-soft)] font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="clay p-5 flex items-center gap-4">
                  <div className="icon-plate w-11 h-11">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="14" rx="2.5" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[var(--color-mute)]">
                      Direct line
                    </div>
                    <a
                      href="mailto:hello@everest.example.com"
                      className="font-display text-lg text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      hello@everest.example.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="clay p-7 lg:p-10 relative overflow-hidden">
                  <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[var(--color-accent-soft)] blur-3xl opacity-60" />
                  <div className="relative">
                    <ContactForm />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="pt-16 pb-10">
        <div className="container-wide">
          <div className="footer-rule mb-12" />

          <div className="grid md:grid-cols-12 gap-10 mb-12">
            <div className="md:col-span-5">
              <a href="#top" className="flex items-center gap-2.5 mb-5">
                <Logo className="h-9 w-9" />
                <span className="font-display text-lg tracking-tight">
                  Everest
                </span>
              </a>
              <p className="text-[var(--color-mute)] max-w-sm leading-relaxed">
                A studio sourcing senior software teams for product,
                modernization, and rescue work.
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="kicker mb-4">Sitemap</div>
              <ul className="space-y-2 text-sm text-[var(--color-ink-soft)]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[var(--color-accent)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <div className="kicker mb-4">Studio</div>
              <ul className="space-y-2 text-sm text-[var(--color-ink-soft)]">
                <li>By appointment</li>
                <li>Mon — Fri, 09:00–18:00</li>
                <li>Worldwide</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pt-8 border-t border-[var(--color-line)] text-xs text-[var(--color-mute)]">
            <p>© {new Date().getFullYear()} Everest Studio. All rights reserved.</p>
            <p className="font-mono">REMOTE OPERATIONS. REAL IMPACT</p>
          </div>
        </div>
      </footer>
    </>
  );
}
