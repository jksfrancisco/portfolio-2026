import { MotionConfig } from "framer-motion"
import { ThemeProvider } from "@/lib/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Navbar } from "@/components/navbar"
import { ThreadBackground } from "@/components/thread-background"
import { MobileCta } from "@/components/mobile-cta"
import { Hero } from "@/components/sections/hero"
import { Process } from "@/components/sections/process"
import { Services } from "@/components/sections/services"
import { Projects } from "@/components/sections/projects"
import { Experience } from "@/components/sections/experience"
import { Skills } from "@/components/sections/skills"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <TooltipProvider>
          <div className="isolate min-h-svh bg-background text-foreground">
            <ThreadBackground />
            <Navbar />
            <main>
              <Hero />
              <Process />
              <Services />
              <Projects />
              <Experience />
              <Skills />
              <About />
              <Contact />
            </main>
            <Footer />
            <MobileCta />
          </div>
        </TooltipProvider>
      </MotionConfig>
    </ThemeProvider>
  )
}

export default App
