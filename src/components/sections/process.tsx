import { useRef, useState } from "react"
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"
import { DashboardWireframe } from "@/components/dashboard-wireframe"
import { cn } from "@/lib/utils"

const steps = [
  {
    title: "Design",
    text: "You see the screens first, as Figma wireframes and prototypes.",
    place: "Figma",
  },
  {
    title: "Build",
    text: "I make it work: the screens, and the API behind them.",
    place: "localhost:3000",
  },
  {
    title: "Ship",
    text: "It goes live, with Docker and GitLab keeping updates repeatable.",
    place: "Production",
  },
]

/** Scrolling wipes a wireframe away to reveal the real product underneath. */
export function Process() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })
  const wipe = useTransform(scrollYProgress, [0.2, 0.75], [0, 100])
  const clipPath = useTransform(wipe, (v) => `inset(0 0 0 ${v}%)`)
  const edge = useTransform(wipe, (v) => `${v}%`)
  const edgeOpacity = useTransform(wipe, [0, 2, 98, 100], [0, 1, 1, 0])

  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setStep(v < 0.25 ? 0 : v < 0.75 ? 1 : 2)
  )

  const current = reduceMotion ? 2 : step

  return (
    <section
      ref={ref}
      aria-labelledby="process-title"
      className={cn("relative", !reduceMotion && "[@media(min-height:560px)]:h-[280vh]")}
    >
      <div
        className={cn(
          "flex items-center py-20",
          !reduceMotion &&
            "[@media(min-height:560px)]:sticky [@media(min-height:560px)]:top-0 [@media(min-height:560px)]:h-svh [@media(min-height:560px)]:pt-20 [@media(min-height:560px)]:pb-24 md:[@media(min-height:560px)]:pb-6"
        )}
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 max-lg:[@media(max-height:700px)]:gap-5 sm:px-6 lg:grid-cols-[17rem_1fr] lg:gap-12 lg:px-8">
          <div>
            <h2
              id="process-title"
              className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              From wireframe to working product
            </h2>
            <ol className="mt-6 space-y-4 max-lg:[@media(max-height:700px)]:mt-4 max-lg:[@media(max-height:700px)]:space-y-2 lg:mt-8 lg:space-y-6">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className={cn(
                    "border-l-4 pl-4 transition-colors duration-300",
                    i === current || reduceMotion
                      ? "border-marigold"
                      : "border-border text-muted-foreground"
                  )}
                >
                  <p className="font-heading text-lg font-semibold">{s.title}</p>
                  <p
                    className={cn(
                      "text-sm text-muted-foreground sm:text-base",
                      // Short phones only have room for the active step.
                      i !== current &&
                        !reduceMotion &&
                        "max-lg:[@media(max-height:800px)]:hidden"
                    )}
                  >
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <figure>
            <div className="overflow-hidden rounded-xl border border-input bg-card shadow-2xl shadow-primary/15">
              <div className="flex h-9 items-center gap-3 border-b border-border px-3">
                <span aria-hidden className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-input" />
                  <span className="size-2.5 rounded-full bg-input" />
                  <span className="size-2.5 rounded-full bg-input" />
                </span>
                <span className="text-xs text-muted-foreground">
                  {steps[current].place}
                </span>
              </div>
              <div className="relative aspect-[2576/1396]">
                <img
                  src="/screenshots/zims-dashboard.webp"
                  alt="School system dashboard showing student and employee totals and enrollment by level"
                  width={1600}
                  height={867}
                  className="absolute inset-0 size-full"
                />
                {!reduceMotion && (
                  <>
                    <motion.div style={{ clipPath }} className="absolute inset-0">
                      <DashboardWireframe />
                    </motion.div>
                    <motion.div
                      aria-hidden
                      style={{ left: edge, opacity: edgeOpacity }}
                      className="absolute inset-y-0 w-1 -translate-x-1/2 bg-marigold"
                    />
                  </>
                )}
              </div>
            </div>
            <figcaption className="mt-3 max-lg:[@media(max-height:700px)]:hidden text-sm text-muted-foreground">
              The school management system I architected and developed.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
