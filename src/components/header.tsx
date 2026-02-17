import Link from "next/link"
import {
  GitHubIcon,
  LinkedInIcon,
  ArrowUpRightIcon,
} from "@/components/icons"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6"
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          className="font-serif text-xl text-foreground transition-colors duration-200 hover:text-accent"
        >
          Matt Leonard
        </Link>

        <div className="flex items-center gap-1 sm:gap-3">
          <a
            href="https://github.com/mattleonard16"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-secondary transition-colors duration-200 hover:text-foreground"
            aria-label="GitHub profile (opens in new tab)"
          >
            <GitHubIcon size={18} />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/matthew-leonard1/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-secondary transition-colors duration-200 hover:text-foreground"
            aria-label="LinkedIn profile (opens in new tab)"
          >
            <LinkedInIcon size={18} />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>

          <a
            href="/resume"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent-muted px-4 py-2 text-sm font-medium text-accent transition-colors duration-200 hover:border-accent/60 hover:bg-accent/20"
            aria-label="Resume PDF (opens in new tab)"
          >
            Resume
            <ArrowUpRightIcon />
          </a>
        </div>
      </nav>
    </header>
  )
}
