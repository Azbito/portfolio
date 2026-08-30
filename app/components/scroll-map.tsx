import { useCallback, useEffect, useState } from "react"
import { useTranslation } from "~/hooks/useTranslation"
import { TranslationKeys } from "~/i18n"
import { cn } from "~/lib/utils"

/**
 * The page's map of itself: one segment per section, sized by how much of the
 * document that section actually occupies, with the viewport drawn as a band
 * moving across it. Doubles as the section navigation.
 */
const SECTIONS = [
	{ id: "top", code: "TOP", labelKey: "sectionIntro" },
	{ id: "about", code: "ABT", labelKey: "about" },
	{ id: "experience", code: "EXP", labelKey: "professionalExperience" },
	{ id: "stack", code: "STK", labelKey: "skills" },
	{ id: "work", code: "WRK", labelKey: "projects" },
	{ id: "contact", code: "CTC", labelKey: "contactMe" },
] as const

type Segment = {
	id: string
	top: number
	height: number
}

export function ScrollMap() {
	const { t } = useTranslation()
	const [segments, setSegments] = useState<Segment[]>([])
	const [viewport, setViewport] = useState({ top: 0, height: 0 })
	const [activeId, setActiveId] = useState<string>("top")

	const measure = useCallback(() => {
		const total = document.documentElement.scrollHeight
		if (total <= 0) return

		const next: Segment[] = []
		for (const section of SECTIONS) {
			const el = document.getElementById(section.id)
			if (!el) continue
			const rect = el.getBoundingClientRect()
			next.push({
				id: section.id,
				top: (rect.top + window.scrollY) / total,
				height: rect.height / total,
			})
		}
		setSegments(next)
	}, [])

	const track = useCallback(() => {
		const total = document.documentElement.scrollHeight
		if (total <= 0) return

		setViewport({
			top: window.scrollY / total,
			height: window.innerHeight / total,
		})

		const probe = window.scrollY + window.innerHeight * 0.35
		let current: string = SECTIONS[0].id
		for (const section of SECTIONS) {
			const el = document.getElementById(section.id)
			if (el && el.offsetTop <= probe) current = section.id
		}
		setActiveId(current)
	}, [])

	useEffect(() => {
		let frame = 0
		const schedule = () => {
			cancelAnimationFrame(frame)
			frame = requestAnimationFrame(() => {
				measure()
				track()
			})
		}

		schedule()

		const observer = new ResizeObserver(schedule)
		observer.observe(document.body)
		window.addEventListener("scroll", track, { passive: true })
		window.addEventListener("resize", schedule)

		return () => {
			cancelAnimationFrame(frame)
			observer.disconnect()
			window.removeEventListener("scroll", track)
			window.removeEventListener("resize", schedule)
		}
	}, [measure, track])

	const goTo = (id: string) => {
		const el = document.getElementById(id)
		if (!el) return

		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
		el.scrollIntoView({
			behavior: reduced.matches ? "auto" : "smooth",
			block: "start",
		})
	}

	if (segments.length === 0) return null

	return (
		<nav
			aria-label={t("pageMap")}
			className="fixed left-6 top-1/2 z-40 hidden h-[58vh] w-24 -translate-y-1/2 2xl:block"
		>
			<div className="relative h-full">
				<span
					aria-hidden
					className="absolute left-0 top-0 h-full w-px bg-line-strong"
				/>

				<span
					aria-hidden
					className="absolute -left-px w-[3px] rounded-full bg-accent transition-[top,height] duration-150 ease-out"
					style={{
						top: `${viewport.top * 100}%`,
						height: `${Math.max(viewport.height * 100, 2)}%`,
					}}
				/>

				{segments.map((segment) => {
					const section = SECTIONS.find((s) => s.id === segment.id)
					if (!section) return null
					const isActive = activeId === segment.id

					return (
						<div
							key={segment.id}
							className="absolute left-0 w-full"
							style={{
								top: `${segment.top * 100}%`,
								height: `${segment.height * 100}%`,
							}}
						>
							<span
								aria-hidden
								className="absolute left-0 top-0 h-px w-2 bg-line-strong"
							/>
							<button
								type="button"
								onClick={() => goTo(segment.id)}
								className={cn(
									"meta absolute left-4 top-0 -translate-y-1/2 rounded-sm px-1 py-0.5 transition-colors hover:text-accent-ink",
									isActive && "text-ink",
								)}
								title={t(section.labelKey as TranslationKeys)}
							>
								{section.code}
							</button>
						</div>
					)
				})}
			</div>
		</nav>
	)
}
