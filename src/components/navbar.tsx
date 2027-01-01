import { useEffect, useState } from "react"
import { motion, useScroll } from "framer-motion"
import { Menu, Moon, Sun, FileDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useTheme } from "@/lib/theme-provider"
import { profile } from "@/lib/data"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "What I build", href: "#services" },
  { label: "Project", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("")
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    // The active section is whichever one crosses a line 40% down the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`
          setActive((prev) =>
            entry.isIntersecting ? href : prev === href ? "" : prev
          )
        }
      },
      { rootMargin: "-40% 0px -59% 0px" }
    )
    for (const { href } of navLinks) {
      const section = document.querySelector(href)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-heading text-lg font-extrabold tracking-tight text-foreground"
        >
          JKF<span className="text-primary">.</span>
          <span className="sr-only">Back to top</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
              className="relative rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current]:text-foreground"
            >
              {active === link.href && (
                <motion.span
                  layoutId="active-section"
                  className="absolute inset-0 rounded-lg bg-secondary"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                />
              )}
              <span className="relative">{link.label}</span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={(e) => toggleTheme(e.currentTarget)}
            aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </Button>
          <Button variant="outline" size="sm" className="hidden sm:inline-flex" asChild>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <FileDown data-icon="inline-start" />
              Resume
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <a
                      href={link.href}
                      className="rounded-lg px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 flex items-center gap-2 rounded-lg border border-border px-3 py-2.5 text-sm text-foreground"
                  >
                    <FileDown className="size-4" />
                    Resume
                  </a>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-marigold"
      />
    </header>
  )
}
