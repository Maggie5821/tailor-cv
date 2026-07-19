"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

const SheetContext = React.createContext<{ open: boolean; setOpen: (open: boolean) => void }>({
  open: false,
  setOpen: () => undefined,
})

function Sheet({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)

  return <SheetContext.Provider value={{ open, setOpen }}>{children}</SheetContext.Provider>
}

function SheetTrigger({ children, asChild }: { children: React.ReactNode; asChild?: boolean }) {
  const { setOpen } = React.useContext(SheetContext)
  const handleOpen = () => setOpen(true)

  if (asChild && React.isValidElement(children)) {
    return <div onClick={handleOpen}>{children}</div>
  }

  return <button onClick={handleOpen}>{children}</button>
}

function SheetContent({ children, className, side = "left" }: { children: React.ReactNode; className?: string; side?: "left" | "right" }) {
  const { open, setOpen } = React.useContext(SheetContext)

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
      <div
        className={cn(
          "relative h-full w-72 border-r border-border bg-background shadow-xl",
          side === "right" ? "ml-auto border-l border-r-0" : "",
          className
        )}
      >
        <button
          className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground hover:bg-muted"
          onClick={() => setOpen(false)}
        >
          <X className="size-4" />
        </button>
        {children}
      </div>
    </div>
  )
}

export { Sheet, SheetTrigger, SheetContent }
