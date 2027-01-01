import { Award, Briefcase, Building2, GraduationCap, MapPin } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { certification, education, profile } from "@/lib/data"

const facts = [
  { icon: Briefcase, label: "Experience", value: "4 years" },
  { icon: Building2, label: "Industries", value: "Fintech and education" },
  { icon: MapPin, label: "Based in", value: profile.location },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-16 bg-muted/80 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About me" />

        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <p className="max-w-[65ch] text-lg leading-relaxed text-pretty">
              {profile.overview}
            </p>
            <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <fact.icon aria-hidden className="size-4 text-primary" />
                    {fact.label}
                  </dt>
                  <dd className="font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div id="education" className="scroll-mt-24">
            <h3 className="flex items-center gap-2.5 font-heading text-xl font-bold">
              <GraduationCap aria-hidden className="size-6 text-primary" />
              Education
            </h3>
            <div className="mt-4 border-l-4 border-primary pl-4">
              <p className="font-medium">{education.degree}</p>
              <p className="text-muted-foreground">{education.school}</p>
              <p className="text-sm text-muted-foreground">{education.period}</p>
            </div>

            <h3 className="mt-10 flex items-center gap-2.5 font-heading text-xl font-bold">
              <Award aria-hidden className="size-6 text-primary" />
              Certification
            </h3>
            <div className="mt-4 border-l-4 border-primary pl-4">
              <p className="font-medium">{certification.name}</p>
              <p className="text-muted-foreground">{certification.issuer}</p>
              <p className="text-sm text-muted-foreground">
                {certification.date}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
