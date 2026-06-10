import { Search, Bell, Moon } from 'lucide-react'

export default function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-[4.25rem] min-w-0 shrink-0 items-center justify-between gap-3 border-b border-[#e8ecf3] bg-white px-4 sm:px-6">
      <div className="relative min-w-0 flex-1 max-w-md lg:max-w-lg">
        <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#98a2b3]" />
        <input
          type="text"
          placeholder="Search or type command..."
          className="w-full rounded-lg border border-[#e8ecf3] bg-[#f9fafb] py-2.5 pl-10 pr-14 text-sm text-[#101828] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#465fff] focus:bg-white focus:ring-[3px] focus:ring-[#465fff]/10 sm:pr-16"
        />
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-[#e8ecf3] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#98a2b3] sm:inline">
          ⌘K
        </kbd>
      </div>
      <div className="flex min-w-0 shrink-0 items-center gap-0.5">
        <button
          type="button"
          className="rounded-lg p-2 text-[#667085] transition-colors hover:bg-[#f4f7fb]"
          aria-label="Toggle dark mode"
        >
          <Moon size={18} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          className="relative rounded-lg p-2 text-[#667085] transition-colors hover:bg-[#f4f7fb]"
          aria-label="Notifications"
        >
          <Bell size={18} strokeWidth={1.75} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#f04438] ring-2 ring-white" />
        </button>
        <div className="ml-1 flex min-w-0 items-center gap-2 border-l border-[#e8ecf3] pl-3 sm:pl-4">
          <img
            src="https://i.pravatar.cc/40?img=12"
            alt="User"
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-[#e8ecf3]"
          />
          <div className="hidden min-w-0 lg:block">
            <p className="truncate text-sm font-semibold text-[#101828]">Usman Asif</p>
            <p className="truncate text-xs text-[#667085]">Admin</p>
          </div>
        </div>
      </div>
    </header>
  )
}
