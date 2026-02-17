import type { Metadata } from "next"
import { DownloadIcon, CloseIcon } from "@/components/icons"

export const metadata: Metadata = {
  title: "Resume | Matt Leonard",
  description: "View and download Matt Leonard's resume.",
}

export default function ResumePage() {
  return (
    <div className="flex min-h-screen flex-col pt-16">
      {/* Top bar */}
      <div className="border-b border-border bg-surface px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:border-border-hover hover:bg-elevated"
          >
            <CloseIcon size={16} />
            Close
          </a>

          <h1 className="font-serif text-lg text-foreground">Resume</h1>

          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-background transition-colors duration-200 hover:bg-accent-hover"
          >
            <DownloadIcon size={16} />
            <span className="hidden sm:inline">Download</span>
          </a>
        </div>
      </div>

      {/* PDF Viewer — fills remaining viewport */}
      <div className="flex flex-1 flex-col">
        <iframe
          src="/resume.pdf"
          title="Matt Leonard's Resume"
          className="flex-1 border-none"
          style={{ minHeight: "calc(100vh - 7.5rem)" }}
        />

        {/* Fallback for mobile/unsupported browsers */}
        <div className="border-t border-border bg-surface px-6 py-4 text-center">
          <p className="text-sm text-muted">
            PDF not loading?{" "}
            <a
              href="/resume.pdf"
              download
              className="text-accent underline underline-offset-2 transition-colors duration-200 hover:text-accent-hover"
            >
              Download it directly
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
