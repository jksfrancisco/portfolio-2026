import { useEffect, useRef } from "react"
import { profile } from "@/lib/data"

type Point = { x: number; y: number; px: number; py: number }

const SEGMENTS = 10
const CLIP = 30 // gap between the crimp and the top of the card
const PEG = 11 // radius of the peg the strap loops over on small screens
const STEP = 1 / 120
const GRAVITY = 2600
const DAMPING = 0.992
const ITERATIONS = 40

/** A smooth curve through the middle of each pair of neighbouring points. */
function curve(points: { x: number; y: number }[]) {
  let d = ""
  for (let i = 1; i < points.length - 1; i++) {
    const a = points[i]
    const b = points[i + 1]
    d += `Q${a.x} ${a.y} ${(a.x + b.x) / 2} ${(a.y + b.y) / 2}`
  }
  const end = points[points.length - 1]
  return `${d}L${end.x} ${end.y}`
}

/**
 * An ID card hanging from a lanyard. The lanyard is a chain of points (Verlet
 * integration) drawn as two straps that meet at a metal crimp, and the card is one heavier point at the end of it. Positions
 * are written straight to the DOM, so React does not render on each frame.
 */
export function IdBadge() {
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const lanyardRef = useRef<SVGSVGElement>(null)
  const crimpRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const stage = stageRef.current!
    const card = cardRef.current!
    const lanyard = lanyardRef.current!
    const backPaths = lanyard.querySelectorAll("[data-strap=back]")
    const frontPaths = lanyard.querySelectorAll("[data-strap=front]")
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    let points: Point[] = []
    let segment = 0 // length of one piece of strap
    let arm = 0 // from the end of the strap to the middle of the card
    let onPeg = false
    let grab: { dx: number; dy: number; x: number; y: number } | null = null
    let frame = 0
    let last = 0
    let pending = 0
    let stillFrames = 0

    const draw = () => {
      const clip = points[SEGMENTS]
      const body = points[SEGMENTS + 1]
      const angle = -Math.atan2(body.x - clip.x, body.y - clip.y)
      card.style.transform = `translate(${body.x}px, ${body.y}px) translate(-50%, -50%) rotate(${angle}rad)`
      card.style.setProperty("--glare", `${50 + angle * 90}%`)

      // Split the chain into two straps that start apart and meet at the crimp.
      const spread = onPeg ? PEG + 5 : 30
      const side = (sign: 1 | -1) =>
        points.slice(0, SEGMENTS + 1).map((p, i) => {
          const gap = sign * spread * (1 - i / SEGMENTS) ** 1.2
          if (i === 0) return { x: p.x + gap, y: p.y }
          const before = points[i - 1]
          const length = Math.hypot(p.x - before.x, p.y - before.y) || 1
          return {
            x: p.x + (gap * (p.y - before.y)) / length,
            y: p.y - (gap * (p.x - before.x)) / length,
          }
        })
      const back = side(1)
      const front = side(-1)
      const start = (p: { x: number; y: number }) =>
        onPeg ? `M${p.x} ${p.y}` : `M${p.x} ${p.y - 60}L${p.x} ${p.y}`
      const backPath = start(back[0]) + curve(back)
      // On a peg, the front strap continues over the top to meet the back one.
      const frontPath = onPeg
        ? `M${back[0].x} ${back[0].y}A${spread} ${spread} 0 0 0 ${front[0].x} ${front[0].y}${curve(front)}`
        : start(front[0]) + curve(front)
      backPaths.forEach((path) => path.setAttribute("d", backPath))
      frontPaths.forEach((path) => path.setAttribute("d", frontPath))

      const above = points[SEGMENTS - 2]
      const lean = -Math.atan2(clip.x - above.x, clip.y - above.y)
      crimpRef.current!.setAttribute(
        "transform",
        `translate(${clip.x} ${clip.y}) rotate(${(lean * 180) / Math.PI})`
      )
    }

    const simulate = () => {
      for (let i = 1; i < points.length; i++) {
        const p = points[i]
        const vx = (p.x - p.px) * DAMPING
        const vy = (p.y - p.py) * DAMPING
        p.px = p.x
        p.py = p.y
        p.x += vx
        p.y += vy + GRAVITY * STEP * STEP
      }

      const body = points[SEGMENTS + 1]
      for (let n = 0; n < ITERATIONS; n++) {
        if (grab) {
          body.x = grab.x
          body.y = grab.y
        }
        for (let i = 0; i <= SEGMENTS; i++) {
          const a = points[i]
          const b = points[i + 1]
          const length = i === SEGMENTS ? arm : segment
          const dx = b.x - a.x
          const dy = b.y - a.y
          const distance = Math.hypot(dx, dy) || 0.001
          // The card outweighs the strap, and the top of the strap is fixed.
          const moveA = i === 0 ? 0 : 1
          const moveB = i === SEGMENTS ? (grab ? 0 : 0.3) : 1
          const pull = (distance - length) / distance / (moveA + moveB)
          a.x += dx * pull * moveA
          a.y += dy * pull * moveA
          b.x -= dx * pull * moveB
          b.y -= dy * pull * moveB
        }
        // Woven strap resists sharp folds, so keep every other point apart.
        for (let i = 0; i < SEGMENTS - 1; i++) {
          const a = points[i]
          const b = points[i + 2]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const distance = Math.hypot(dx, dy) || 0.001
          const shortest = segment * 1.9
          if (distance >= shortest) continue
          const push = ((distance - shortest) / distance) * (i === 0 ? 0.5 : 0.25)
          if (i > 0) {
            a.x += dx * push
            a.y += dy * push
          }
          b.x -= dx * push
          b.y -= dy * push
        }
      }
    }

    const tick = (now: number) => {
      pending += Math.min((now - last) / 1000, 0.05)
      last = now
      while (pending >= STEP) {
        simulate()
        pending -= STEP
      }
      draw()
      const moving = points.some(
        (p) => Math.hypot(p.x - p.px, p.y - p.py) > 0.012
      )
      // A swing is briefly still at each end, so wait before stopping.
      stillFrames = grab || moving ? 0 : stillFrames + 1
      frame = stillFrames < 40 ? requestAnimationFrame(tick) : 0
    }

    const wake = () => {
      if (frame) return
      last = performance.now()
      pending = 0
      stillFrames = 0
      frame = requestAnimationFrame(tick)
    }

    /** Hang the card at the given angle from vertical, at rest. */
    const hang = (angle: number) => {
      const height = card.offsetHeight
      arm = height / 2 + CLIP
      onPeg = window.innerWidth < 1024
      const top = onPeg ? PEG + 8 : -10
      const room = stage.clientHeight - height / 2 - 24 - arm - top
      const ideal = stage.clientHeight * 0.53 - arm - top
      segment = Math.max(50, onPeg ? room : Math.min(room, ideal)) / SEGMENTS
      points = Array.from({ length: SEGMENTS + 2 }, (_, i) => {
        const reach = Math.min(i, SEGMENTS) * segment + (i > SEGMENTS ? arm : 0)
        const x = stage.clientWidth / 2 + Math.sin(angle) * reach
        const y = top + Math.cos(angle) * reach
        return { x, y, px: x, py: y }
      })
      draw()
    }

    const aim = (e: PointerEvent) => {
      if (!grab) return
      const box = stage.getBoundingClientRect()
      const x = e.clientX - box.left + grab.dx
      const y = e.clientY - box.top + grab.dy
      // The strap gives a little, then holds.
      const anchor = points[0]
      const limit = (segment * SEGMENTS + arm) * 1.08
      const distance = Math.hypot(x - anchor.x, y - anchor.y)
      const scale = Math.min(1, limit / distance)
      grab.x = anchor.x + (x - anchor.x) * scale
      grab.y = anchor.y + (y - anchor.y) * scale
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      const box = stage.getBoundingClientRect()
      const body = points[SEGMENTS + 1]
      grab = {
        dx: body.x - (e.clientX - box.left),
        dy: body.y - (e.clientY - box.top),
        x: body.x,
        y: body.y,
      }
      card.setPointerCapture(e.pointerId)
      wake()
    }
    const onUp = () => {
      grab = null
    }

    let width = 0
    let height = 0
    const observer = new ResizeObserver(() => {
      if (stage.clientWidth === width && stage.clientHeight === height) return
      const first = width === 0
      width = stage.clientWidth
      height = stage.clientHeight
      hang(first && !reduceMotion.matches ? 0.75 : 0)
      wake()
    })
    observer.observe(stage)

    card.addEventListener("pointerdown", onDown)
    card.addEventListener("pointermove", aim)
    card.addEventListener("pointerup", onUp)
    card.addEventListener("pointercancel", onUp)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      card.removeEventListener("pointerdown", onDown)
      card.removeEventListener("pointermove", aim)
      card.removeEventListener("pointerup", onUp)
      card.removeEventListener("pointercancel", onUp)
    }
  }, [])

  return (
    <div ref={stageRef} className="relative h-[34rem] lg:h-full lg:min-h-[38rem]">
      <svg
        ref={lanyardRef}
        aria-hidden="true"
        fill="none"
        strokeLinejoin="round"
        className="pointer-events-none absolute inset-0 size-full overflow-visible [--strap-back:#17265f] [--strap-edge:#101b47] [--strap-print:#b9c7fb] [--strap:#22367f] dark:[--strap-back:#9aa7cf] dark:[--strap-edge:#7e8cb8] dark:[--strap-print:#2b3f8c] dark:[--strap:#d9e1f7]"
      >
        <defs>
          <linearGradient id="badge-metal" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#6d7893" />
            <stop offset="0.3" stopColor="#f1f4fb" />
            <stop offset="0.55" stopColor="#a9b3ca" />
            <stop offset="1" stopColor="#5b6580" />
          </linearGradient>
          {/* The far strap falls into shade as it drops behind the near one. */}
          <linearGradient
            id="badge-back"
            gradientUnits="userSpaceOnUse"
            x1="0"
            x2="0"
            y1="15"
            y2="75"
          >
            <stop offset="0" stopColor="var(--strap)" />
            <stop offset="1" stopColor="var(--strap-back)" />
          </linearGradient>
          <path id="badge-strap" data-strap="front" />
        </defs>

        <circle
          cx="50%"
          cy={PEG + 8}
          r={PEG}
          fill="url(#badge-metal)"
          className="lg:hidden"
        />

        {(["back", "front"] as const).map((strap) => (
          <g key={strap}>
            <path data-strap={strap} strokeWidth="16" stroke="var(--strap-edge)" />
            <path
              data-strap={strap}
              strokeWidth="13.5"
              stroke={strap === "front" ? "var(--strap)" : "url(#badge-back)"}
            />
            {/* Fine ribs of the weave */}
            <path
              data-strap={strap}
              strokeWidth="13.5"
              strokeDasharray="1 2"
              stroke="var(--strap-edge)"
              opacity="0.22"
            />
          </g>
        ))}
        <text
          dy="2.8"
          fontSize="8"
          fontWeight="700"
          letterSpacing="0.6"
          fill="var(--strap-print)"
        >
          <textPath href="#badge-strap" startOffset="6">
            {`${profile.name}   `.repeat(8)}
          </textPath>
        </text>

        <g ref={crimpRef}>
          <rect x="-11" y="-17" width="22" height="18" rx="2.5" fill="url(#badge-metal)" />
          <path d="M-11 -12.5H11M-11 -3.5H11" stroke="#4d5670" opacity="0.55" />
        </g>
      </svg>

      <div
        ref={cardRef}
        className="absolute top-0 left-0 w-56 cursor-grab touch-pan-y select-none active:cursor-grabbing lg:w-68"
      >
        {/* Swivel and hook, which turn with the card */}
        <svg
          aria-hidden="true"
          viewBox="0 0 28 54"
          fill="none"
          className="absolute -top-[30px] left-1/2 z-10 h-[54px] w-7 -translate-x-1/2"
        >
          <rect x="10.5" y="0" width="7" height="8" rx="2" fill="url(#badge-metal)" />
          <circle cx="14" cy="10" r="5" fill="url(#badge-metal)" />
          <path
            d="M14 14C6 18 6 26 6 36a8 8 0 0 0 16 0V26"
            stroke="#5b6580"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M14 14C6 18 6 26 6 36a8 8 0 0 0 16 0V26"
            stroke="#d5dbea"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path d="M21 25 15.5 15.5" stroke="#98a3bd" strokeWidth="3" strokeLinecap="round" />
        </svg>

        <div className="relative overflow-hidden rounded-2xl bg-white text-[#0f1a38] shadow-2xl ring-1 shadow-[#0b1330]/30 ring-[#0f1a38]/10">
          <div className="flex h-12 items-start justify-center bg-[#22367f] pt-3">
            <span className="h-3 w-14 rounded-full bg-background shadow-[inset_0_1.5px_2px_rgb(0_0_0/0.45)]" />
          </div>
          <img
            src="/myprofileimg.webp"
            alt={profile.name}
            width={900}
            height={900}
            draggable={false}
            fetchPriority="high"
            className="aspect-square w-full object-cover"
          />
          <div className="border-t-4 border-marigold px-3 pt-3.5 pb-4 text-center lg:px-4 lg:pb-5">
            <p className="font-heading text-[14px] leading-tight font-bold whitespace-nowrap lg:text-[17.5px]">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-[#515c7a] lg:text-base">
              {profile.title}
            </p>
          </div>
          {/* Light that slides across the plastic as the card tilts. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_calc(var(--glare)-16%),rgb(255_255_255/0.28)_var(--glare),transparent_calc(var(--glare)+16%))]"
          />
        </div>
      </div>
    </div>
  )
}
