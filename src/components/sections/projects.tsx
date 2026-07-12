import { useState } from "react"
import { motion } from "framer-motion"
import { Building2, Calendar, CheckCircle2 } from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { SectionHeading } from "@/components/section-heading"
import { projects } from "@/lib/data"

function ProjectScreenshots({
  screenshots,
}: {
  screenshots: { src: string; alt: string }[]
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="mt-4 grid grid-cols-4 gap-2">
      {screenshots.map((shot, i) => (
        <Dialog
          key={shot.src}
          open={openIndex === i}
          onOpenChange={(open) => setOpenIndex(open ? i : null)}
        >
          <DialogTrigger asChild>
            <button
              type="button"
              className="overflow-hidden rounded-md border transition-opacity hover:opacity-80"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="aspect-video w-full object-cover object-top"
              />
            </button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>{shot.alt}</DialogTitle>
            <img src={shot.src} alt={shot.alt} className="w-full rounded-md" />
          </DialogContent>
        </Dialog>
      ))}
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Notable work"
          description="Products I've taken from concept to production — often as the sole developer and designer."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="h-full"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <CardDescription>{project.tagline}</CardDescription>
                  <div className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Building2 className="size-3.5" />
                      {project.org}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="size-3.5" />
                      {project.period}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {"screenshots" in project && project.screenshots && (
                    <ProjectScreenshots screenshots={project.screenshots} />
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
