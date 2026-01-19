export default function AnnouncementBar() {
  return (
    <a
      href="/unified-linkedin-inbox"
      className="block w-full bg-gradient-to-r from-accent/20 via-accent/10 to-accent/20 py-3 px-4 text-center hover:from-accent/30 hover:via-accent/20 hover:to-accent/30 transition-all"
    >
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <span className="text-accent font-semibold">🚀 New: LinkedIn Unified Inbox is live!</span>
        <span className="text-text-secondary text-sm hidden sm:inline">
          Now you can turn every post comment into a qualified lead — all from one inbox.
        </span>
        <span className="text-accent font-medium text-sm">Learn more →</span>
      </div>
    </a>
  )
}
