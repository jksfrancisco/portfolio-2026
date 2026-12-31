import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Maximize2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { SectionHeading } from "@/components/section-heading"
import { projects } from "@/lib/data"
import { cn } from "@/lib/utils"

type Screenshot = { src: string; alt: string }

function Gallery({ screenshots }: { screenshots: Screenshot[] }) {
  const [index, setIndex] = useState(0)
  const shot = screenshots[index]

  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Enlarge ${shot.alt}`}
            className="group relative block aspect-[1600/867] w-full cursor-zoom-in overflow-hidden rounded-xl border border-input bg-[#05070f] outline-none focus-visible:ring-3 focus-visible:ring-ring"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                width={1600}
                height={867}
                loading="lazy"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 size-full object-cover"
              />
            </AnimatePresence>
            <span className="absolute right-3 bottom-3 rounded-lg bg-marigold p-2 text-marigold-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Maximize2 className="size-4" />
            </span>
          </button>
        </DialogTrigger>
        <DialogContent className="max-w-6xl">
          <DialogTitle>{shot.alt}</DialogTitle>
          <img src={shot.src} alt={shot.alt} className="w-full rounded-md" />
        </DialogContent>
      </Dialog>

      <div className="mt-3 grid grid-cols-4 gap-3">
        {screenshots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-label={`Show ${s.alt}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "overflow-hidden rounded-lg border-2 transition outline-none focus-visible:ring-3 focus-visible:ring-ring",
              i === index
                ? "border-marigold"
                : "border-transparent opacity-60 hover:opacity-100"
            )}
          >
            <img src={s.src} alt="" loading="lazy" className="w-full" />
          </button>
        ))}
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Two products, built end to end"
          description="On both, I was the designer as well as the developer."
        />

        <div className="space-y-20">
          {projects.map((project) => (
            <article key={project.name}>
              {"screenshots" in project && project.screenshots && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-10"
                >
                  <Gallery screenshots={project.screenshots} />
                </motion.div>
              )}

              <div className="grid gap-8 border-t-4 border-primary pt-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <div>
                  <h3 className="font-heading text-2xl font-bold tracking-tight">
                    {project.name}
                  </h3>
                  <p className="mt-1 font-medium">{project.tagline}</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {project.org}
                    <br />
                    {project.period}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-secondary px-2.5 py-1 text-sm"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-lg text-pretty">{project.description}</p>
                  <ul className="mt-5 list-disc space-y-2.5 pl-5 text-muted-foreground marker:text-primary">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
