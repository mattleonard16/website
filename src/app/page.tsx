import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  EmailIcon,
} from "@/components/icons"

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center px-6 pb-20 pt-32 sm:pt-40">
        {/* Subtle radial glow */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          {/* Headline */}
          <h1
            className="animate-fade-up font-serif text-5xl leading-tight text-foreground sm:text-7xl"
            style={{ animationDelay: "0ms", textWrap: "balance" }}
          >
            Matt Leonard
          </h1>

          {/* Tagline */}
          <p
            className="animate-fade-up mt-4 text-lg font-medium text-accent sm:text-xl"
            style={{ animationDelay: "100ms" }}
          >
            Software engineer &middot; Santa Clara, CA
          </p>

          {/* Subtitle */}
          <p
            className="animate-fade-up mx-auto mt-4 max-w-lg text-base leading-relaxed text-secondary"
            style={{ animationDelay: "200ms", textWrap: "pretty" }}
          >
            Take a look at what I&rsquo;ve been working on.
          </p>

          {/* CTA Row */}
          <div
            className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animationDelay: "350ms" }}
          >
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors duration-200 hover:bg-accent"
            >
              View Projects
              <ArrowDownIcon />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-border-hover hover:bg-elevated"
            >
              Contact
              <EmailIcon size={16} />
            </a>

            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-accent/30 bg-accent-muted px-6 py-3 text-sm font-medium text-accent transition-colors duration-200 hover:border-accent/60 hover:bg-accent/20"
            >
              Resume
              <ArrowUpRightIcon size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="scroll-mt-20 border-t border-border px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Selected Work
          </p>
          <h2
            className="mt-3 font-serif text-3xl text-foreground sm:text-4xl"
            style={{ textWrap: "balance" }}
          >
            Projects
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <a
              href="https://github.com/mattleonard16/ridecomparsion"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-hover hover:bg-elevated"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
                  TypeScript
                </span>
                <ArrowUpRightIcon size={16} />
              </div>
              <h3 className="font-serif text-lg text-foreground">
                Ride Comparison
              </h3>
              <p className="mt-1 text-sm text-secondary">
                Compare prices and wait times across Uber, Lyft, and Taxi
                services in real time.
              </p>
            </a>

            <a
              href="https://github.com/mattleonard16/nflalgorithm"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-hover hover:bg-elevated"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
                  Python
                </span>
                <ArrowUpRightIcon size={16} />
              </div>
              <h3 className="font-serif text-lg text-foreground">
                NFL Algorithm
              </h3>
              <p className="mt-1 text-sm text-secondary">
                ML-powered player performance prediction and value betting
                engine with Kelly Criterion optimization.
              </p>
            </a>

            <a
              href="https://github.com/cicconel11/TeamNetwork"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-hover hover:bg-elevated"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
                  Next.js &middot; Supabase
                </span>
                <ArrowUpRightIcon size={16} />
              </div>
              <h3 className="font-serif text-lg text-foreground">
                Team Network
              </h3>
              <p className="mt-1 text-sm text-secondary">
                Full-stack team collaboration platform with authentication,
                payments via Stripe, and real-time features.
              </p>
            </a>

            <a
              href="https://github.com/mattleonard16"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-hover hover:bg-elevated"
            >
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
                      GitHub
                    </span>
                    <ArrowUpRightIcon size={16} />
                  </div>
                  <h3 className="font-serif text-lg text-foreground">
                    More Projects
                  </h3>
                  <p className="mt-1 text-sm text-secondary">
                    Explore more of my work on GitHub, from web apps to
                    automation tools and beyond.
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-border px-6 py-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Get in Touch
          </p>
          <h2
            className="mt-3 font-serif text-3xl text-foreground sm:text-4xl"
            style={{ textWrap: "balance" }}
          >
            Let&rsquo;s Work Together
          </h2>
          <p className="mx-auto mt-4 max-w-md text-secondary">
            I&rsquo;m always open to new opportunities and interesting
            conversations.
          </p>

          <a
            href="mailto:mleonard1616@gmail.com"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3 text-sm font-medium text-background transition-colors duration-200 hover:bg-accent-hover"
          >
            <EmailIcon size={16} />
            Send an Email
          </a>
        </div>
      </section>
    </>
  )
}
