import { useEffect, useRef } from "react"

export function CursorGlow() {
	const ref = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		const el = ref.current
		if (!el) return

		let raf = 0
		let targetX = window.innerWidth / 2
		let targetY = window.innerHeight / 2
		let currentX = targetX
		let currentY = targetY

		const onMove = (e: PointerEvent) => {
			targetX = e.clientX
			targetY = e.clientY
		}

		const tick = () => {
			currentX += (targetX - currentX) * 0.12
			currentY += (targetY - currentY) * 0.12
			el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`
			raf = requestAnimationFrame(tick)
		}

		window.addEventListener("pointermove", onMove, { passive: true })
		raf = requestAnimationFrame(tick)

		return () => {
			window.removeEventListener("pointermove", onMove)
			cancelAnimationFrame(raf)
		}
	}, [])

	return (
		<div
			ref={ref}
			aria-hidden
			className="pointer-events-none fixed top-0 left-0 -z-10 h-[40rem] w-[40rem] rounded-full opacity-70 mix-blend-screen dark:mix-blend-screen"
			style={{
				background:
					"radial-gradient(circle at center, color-mix(in oklab, var(--brand-primary) 30%, transparent) 0%, color-mix(in oklab, var(--brand-primary) 10%, transparent) 30%, transparent 70%)",
				filter: "blur(40px)",
			}}
		/>
	)
}
