import { motion } from "framer-motion"
import { FileDown, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { profile } from "@/lib/data"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="top"
      className="flex min-h-[calc(100svh-2rem)] items-center pt-24 pb-12"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8">
        <div>
          <h1 className="font-heading text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
            {["James Kheil", "Francisco"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: i * 0.1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="mt-6 max-w-xl text-xl text-pretty text-muted-foreground sm:text-2xl">
              Full stack software engineer. I design the interface, build the
              system behind it, and ship both to production.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="cta" size="xl" asChild>
                <a href={`mailto:${profile.email}`}>
                  <Mail /> Email me
                </a>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <FileDown /> Resume
                </a>
              </Button>
              <Button variant="ghost" size="xl" asChild>
                <a href="#projects">See my projects</a>
              </Button>
            </div>

            <p className="mt-8 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              {profile.location}. Open to remote and onsite roles.
            </p>
          </motion.div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[17rem] sm:max-w-sm lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
            className="absolute top-[7%] left-[7%] size-[74%] overflow-hidden rounded-full"
          >
            <img
              src="/myprofileimg.webp"
              alt={profile.name}
              width={900}
              height={900}
              fetchPriority="high"
              className="size-full object-cover"
            />
          </motion.div>
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            className="absolute inset-0 size-full stroke-primary"
          >
            <motion.circle
              cx="44"
              cy="44"
              r="37"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
            />
            <motion.line
              x1="70.5"
              y1="70.5"
              x2="90"
              y2="90"
              className="stroke-marigold"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.35, delay: 1.15, ease: "easeOut" }}
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
