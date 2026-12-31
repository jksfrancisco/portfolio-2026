import { createContext, useContext, useEffect, useState } from "react"
import { flushSync } from "react-dom"

type Theme = "dark" | "light"

type ThemeProviderState = {
  theme: Theme
  toggleTheme: (origin?: Element) => void
}

const ThemeProviderContext = createContext<ThemeProviderState | undefined>(
  undefined
)

function getInitialTheme(): Theme {
  const stored = localStorage.getItem("theme")
  if (stored === "dark" || stored === "light") return stored
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.toggle("dark", theme === "dark")
    localStorage.setItem("theme", theme)
  }, [theme])

  const toggleTheme = (origin?: Element) => {
    const next: Theme = theme === "dark" ? "light" : "dark"
    const root = document.documentElement
    const apply = () => {
      flushSync(() => setTheme(next))
      root.classList.toggle("dark", next === "dark")
    }

    if (!("startViewTransition" in document)) return apply()

    if (origin) {
      const box = origin.getBoundingClientRect()
      root.style.setProperty("--theme-x", `${box.left + box.width / 2}px`)
      root.style.setProperty("--theme-y", `${box.top + box.height / 2}px`)
    }
    document.startViewTransition(apply)
  }

  return (
    <ThemeProviderContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeProviderContext)
  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider")
  return context
}
