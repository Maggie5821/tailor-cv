"use client"

import { Menu, CircleUserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/src/components/ui/sheet"
import { Sidebar } from "./sidebar"

export function Header({ title }: { title: string }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 md:px-6">
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="size-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0">
            <Sidebar className="h-full border-none" />
          </SheetContent>
        </Sheet>

        <h1 className="text-lg font-semibold tracking-tight text-foreground">{title}</h1>
      </div>

      <button className="flex size-9 items-center justify-center rounded-full border border-border bg-muted/60 text-muted-foreground transition hover:bg-muted">
        <CircleUserRound className="size-5" />
      </button>
    </header>
  )
}
