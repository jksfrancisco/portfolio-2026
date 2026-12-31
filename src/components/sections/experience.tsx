import { motion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { experience } from "@/lib/data"
import { cn } from "@/lib/utils"

type Step = { title: string; period: string }

/** Listed newest first, but drawn from the first role up to the current one. */
function Progression({ steps }: { steps: Step[] }) {
  return (
    <motion.ol
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.8 }}
    >
      {steps.map((step, i) => {
        const isCurrent = i === 0
        const isFirst = i === steps.length - 1
        const delay = (steps.length - 1 - i) * 0.45

        return (
          <li key={step.title} className={cn("relative pl-9", !isFirst && "pb-7")}>
            {!isFirst && (
              <motion.span
                aria-hidden
                variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1 } }}
                transition={{ duration: 0.4, delay: delay - 0.4, ease: "easeInOut" }}
                className="absolute top-4 -bottom-4 left-[9px] w-0.5 origin-bottom bg-primary"
              />
            )}
            <motion.span
              aria-hidden
              variants={{ hidden: { scale: 0 }, show: { scale: 1 } }}
              transition={{ type: "spring", bounce: 0.4, duration: 0.5, delay }}
              className={cn(
                "absolute top-1.5 left-0 size-5 rounded-full border-4",
                isCurrent
                  ? "border-marigold bg-marigold"
                  : "border-primary bg-background"
              )}
            />
            <p className={cn("font-heading text-lg", isCurrent ? "font-bold" : "font-medium")}>
              {step.title}
            </p>
            <p className="text-sm text-muted-foreground tabular-nums">
              {step.period}
            </p>
          </li>
        )
      })}
    </motion.ol>
  )
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 bg-muted py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Three roles at one company" />

        {experience.map((job) => (
          <div
            key={job.company}
            className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16"
          >
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h3 className="font-heading text-xl font-bold">{job.company}</h3>
              <p className="mt-1 mb-8 text-muted-foreground">
                {job.location}, {job.period}
              </p>
              <Progression steps={job.progression} />
              <p className="mt-6 max-w-sm text-muted-foreground">
                {job.progressionNote}
              </p>
            </div>

            <div className="space-y-12">
              {job.projects.map((project) => {
                const [name, about] = project.name.split(" — ")
                return (
                  <div key={project.name}>
                    <h4 className="font-heading text-xl font-bold">{name}</h4>
                    <p className="mt-0.5 font-medium">{about}</p>
                    <ul className="mt-4 list-disc space-y-2.5 pl-5 text-muted-foreground marker:text-primary">
                      {project.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
