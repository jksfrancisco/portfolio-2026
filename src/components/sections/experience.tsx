import { motion } from "framer-motion"
import { Briefcase, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { SectionHeading } from "@/components/section-heading"
import { experience } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="From government systems to fintech platforms — five years of shipping production software."
        />

        <ol className="relative border-l border-border pl-6 sm:pl-8">
          {experience.map((job, i) => (
            <motion.li
              key={job.role + job.period}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn("relative", i !== experience.length - 1 && "pb-12")}
            >
              <span
                className={cn(
                  "absolute top-1 -left-[calc(1.5rem+5px)] flex size-2.5 items-center justify-center rounded-full sm:-left-[calc(2rem+5px)]",
                  job.current ? "bg-primary ring-4 ring-primary/20" : "bg-border"
                )}
              />

              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {job.role}
                </h3>
                {job.current && <Badge>Current</Badge>}
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Briefcase className="size-3.5" />
                  {job.company}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  {job.location}
                </span>
                <span>{job.period}</span>
              </div>

              <div className="mt-4 space-y-5">
                {job.projects.map((project) => (
                  <div key={project.name ?? project.bullets[0]}>
                    {project.name && (
                      <p className="mb-1.5 text-sm font-medium text-foreground">
                        {project.name}
                      </p>
                    )}
                    <ul className="space-y-1.5">
                      {project.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/50" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
