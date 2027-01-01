import { useEffect, useRef } from "react"
import { profile } from "@/lib/data"

type Point = { x: number; y: number; px: number; py: number }

const SEGMENTS = 10
const CLIP = 30 // gap between the end of the strap and the top of the card
const STEP = 1 / 120
const GRAVITY = 2600
const DAMPING = 0.992
const ITERATIONS = 40

/**
 * An ID card hanging from a lanyard. The strap is a chain of points (Verlet
 * integration) and the card is one heavier point at the end of it. Positions
 * are written straight to the DOM, so React does not render on each frame.
 */
export function IdBadge() {
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const strapRef = useRef<SVGPathElement>(null)
  const stitchRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const stage = stageRef.current!
    const card = cardRef.current!
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    let points: Point[] = []
    let segment = 0 // length of one piece of strap
    let arm = 0 // from the end of the strap to the middle of the card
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

      let d = `M${points[0].x} ${points[0].y}`
      for (let i = 1; i < SEGMENTS; i++) {
        const a = points[i]
        const b = points[i + 1]
        d += `Q${a.x} ${a.y} ${(a.x + b.x) / 2} ${(a.y + b.y) / 2}`
      }
      d += `L${clip.x} ${clip.y}`
      strapRef.current!.setAttribute("d", d)
      stitchRef.current!.setAttribute("d", d)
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
      const room = stage.clientHeight - height / 2 - 24 - arm
      const ideal = stage.clientHeight * 0.53 - arm
      segment = Math.max(50, Math.min(room, ideal)) / SEGMENTS
      points = Array.from({ length: SEGMENTS + 2 }, (_, i) => {
        const reach = Math.min(i, SEGMENTS) * segment + (i > SEGMENTS ? arm : 0)
        const x = stage.clientWidth / 2 + Math.sin(angle) * reach
        const y = Math.cos(angle) * reach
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
    <div ref={stageRef} className="relative h-[27rem] lg:h-full lg:min-h-[38rem]">
      <svg
        aria-hidden="true"
        fill="none"
        strokeLinejoin="round"
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        <path ref={strapRef} strokeWidth="20" className="stroke-[#2a49c8]" />
        <path ref={stitchRef} strokeWidth="3" className="stroke-marigold" />
      </svg>
      {/* On small screens the strap needs something to hang from. */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 h-2.5 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground lg:hidden"
      />

      <div
        ref={cardRef}
        className="absolute top-0 left-0 w-52 cursor-grab touch-pan-y select-none active:cursor-grabbing lg:w-68"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 40 52"
          fill="none"
          className="absolute -top-9 left-1/2 z-10 h-13 w-10 -translate-x-1/2"
        >
          <rect x="6" y="1" width="28" height="12" rx="3" fill="#8b97b5" />
          <path d="M20 13v8" stroke="#8b97b5" strokeWidth="7" />
          <rect x="13" y="20" width="14" height="28" rx="7" stroke="#c3cce1" strokeWidth="4" />
        </svg>

        <div className="relative overflow-hidden rounded-2xl bg-white text-[#0f1a38] shadow-2xl ring-1 shadow-[#0b1330]/30 ring-[#0f1a38]/10">
          <div className="flex h-14 items-end justify-center bg-[#2a49c8] pb-2.5">
            <span className="h-2.5 w-14 rounded-full bg-[#0b1330]" />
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
          <div className="border-t-4 border-marigold px-4 pt-3 pb-4 lg:px-5 lg:pb-5">
            <p className="font-heading text-lg leading-tight font-bold lg:text-xl">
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
