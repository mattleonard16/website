import {
  GitHubIcon,
  LinkedInIcon,
  EmailIcon,
  ArrowUpRightIcon,
} from "@/components/icons"

const footerLinks = [
  {
    label: "GitHub",
    href: "https://github.com/mattleonard16",
    icon: <GitHubIcon size={18} />,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/matthew-leonard1/",
    icon: <LinkedInIcon />,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:mleonard1616@gmail.com",
    icon: <EmailIcon />,
    external: false,
  },
  {
    label: "Resume",
    href: "/resume",
    icon: <ArrowUpRightIcon />,
    external: true,
  },
] as const

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          <p className="font-serif text-lg text-secondary">Matt Leonard</p>

          <nav aria-label="Footer navigation">
            <ul className="flex items-center gap-6">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center gap-1.5 text-sm text-muted transition-colors duration-200 hover:text-foreground"
                    aria-label={
                      link.external
                        ? `${link.label} (opens in new tab)`
                        : link.label
                    }
                  >
                    {link.icon}
                    <span className="hidden sm:inline">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <p className="text-center text-xs text-muted" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Matt Leonard
          </p>
        </div>
      </div>
    </footer>
  )
}
