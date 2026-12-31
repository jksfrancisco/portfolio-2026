import { profile } from "@/lib/data"

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-2 px-4 py-8 text-sm text-muted-foreground sm:px-6 lg:px-8">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <a href="#top" className="hover:text-foreground">
        Back to top
      </a>
    </footer>
  )
}
