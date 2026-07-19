"use client"

import Link from "next/link"
import { LayoutDashboard, FileText, Sparkles, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/resumes", label: "My Resumes", icon: FileText },
  { href: "/dashboard/analysis", label: "AI Analysis", icon: Sparkles },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

export function Sidebar({ className }: { className?: string }) {
  return (
    <aside
      className={cn(
        "flex h-full w-60 flex-col border-r border-border bg-background/95 px-4 py-6",
        className
      )}
    >
      <div className="mb-8 px-2">
        <Link href="/" className="text-lg font-semibold tracking-tight text-foreground">
          TailorCV
        </Link>
      </div>

      <nav className="flex-1 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <Icon className="size-4" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="flex items-center gap-3 rounded-lg border border-border/70 bg-muted/40 px-3 py-3">
        <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
          U
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">User</p>
          <p className="truncate text-xs text-muted-foreground">Account</p>
        </div>
      </div>
    </aside>
  )
}
