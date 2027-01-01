import { motion } from "framer-motion"
import { ScreenshotCarousel } from "@/components/screenshot-carousel"
import { SectionHeading } from "@/components/section-heading"
import { project } from "@/lib/data"

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={project.name} />

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <ScreenshotCarousel
            label={`${project.name} screenshots`}
            screenshots={project.screenshots}
          />
        </motion.div>

        <div className="mt-10 grid gap-8 border-t-4 border-primary pt-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h3 className="font-heading text-xl font-bold">{project.client}</h3>
            <p className="mt-1 text-muted-foreground">
              {project.type}, {project.period}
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
            <p className="text-xl text-pretty">{project.summary}</p>
            <h4 className="mt-8 font-heading font-semibold">
              Technical details
            </h4>
            <ul className="mt-3 list-disc space-y-2.5 pl-5 text-muted-foreground marker:text-primary">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
