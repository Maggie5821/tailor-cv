import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <section className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-6">
          <span className="inline-flex rounded-full border border-border bg-muted/60 px-3 py-1 text-sm font-medium text-muted-foreground">
            AI-assisted resume refinement
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            TailorCV
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Create polished, tailored resumes faster with a focused workspace designed for modern professionals.
          </p>
          <div className="flex justify-center">
            <Button size="lg">
              <Link href="/login">Get Started</Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border px-6 py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} TailorCV. All rights reserved.
      </footer>
    </main>
  )
}
