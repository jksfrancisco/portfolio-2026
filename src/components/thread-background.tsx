import { motion, useScroll, useSpring, useTransform } from "framer-motion"

const PERIOD = 1000

/** One wave drawn twice, so sliding it by half its width loops seamlessly. */
function wave(y: number, height: number, phase: number) {
  const points = Array.from({ length: 81 }, (_, i) => {
    const x = (i / 40) * PERIOD
    const turn = (x / PERIOD) * Math.PI * 2
    const rise =
      Math.sin(turn + phase) * height + Math.sin(turn * 2 + phase) * height * 0.3
    return `${x} ${(y + rise).toFixed(1)}`
  })
  return `M${points.join("L")}`
}

const layers = [
  { y: 330, height: 90, phase: 0, seconds: 48, reverse: false, lag: 0.25 },
  { y: 520, height: 120, phase: 2.1, seconds: 66, reverse: true, lag: 0.5 },
  { y: 700, height: 75, phase: 4, seconds: 56, reverse: false, lag: 0.8 },
]
// Strands in a layer drift apart and back together along the wave.
const strands = [0, 1, 2, 3]

/** Faint threads that drift behind the page and trail the scroll a little. */
export function ThreadBackground() {
  const { scrollY } = useScroll()
  const trailing = useSpring(scrollY, { stiffness: 60, damping: 20, mass: 0.6 })
  const delay = useTransform([scrollY, trailing], ([now, late]: number[]) =>
    Math.max(-110, Math.min(110, (late - now) * 0.3))
  )
  const near = useTransform(delay, (d) => d * layers[0].lag)
  const middle = useTransform(delay, (d) => d * layers[1].lag)
  const far = useTransform(delay, (d) => d * layers[2].lag)
  const shifts = [near, middle, far]

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden text-primary opacity-[0.17] dark:opacity-[0.16]"
    >
      {layers.map((layer, i) => (
        <motion.div key={layer.y} style={{ y: shifts[i] }} className="absolute inset-0">
          <svg
            viewBox={`0 0 ${PERIOD * 2} 1000`}
            preserveAspectRatio="none"
            fill="none"
            stroke="currentColor"
            className="h-full w-[max(200vw,2400px)] animate-[drift_linear_infinite] will-change-transform motion-reduce:animate-none"
            style={{
              animationDuration: `${layer.seconds}s`,
              animationDirection: layer.reverse ? "reverse" : "normal",
            }}
          >
            {strands.map((s) => (
              <path
                key={s}
                d={wave(layer.y + s * 9, layer.height - s * 13, layer.phase + s * 0.16)}
                vectorEffect="non-scaling-stroke"
                strokeWidth={s === 0 ? 1.75 : 1}
              />
            ))}
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
