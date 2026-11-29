import { useEffect } from "react"

/**
 * Cells that start below the fold are hidden on mount, then "stamped" in when
 * they scroll into view. Anything already visible is left alone, and with
 * reduced motion nothing is touched, so the markup always ships readable.
 */
export function usePopIn(selector: string) {
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
			return

		const targets = [
			...document.querySelectorAll<HTMLElement>(selector),
		].filter(
			(el) => el.getBoundingClientRect().top > window.innerHeight * 0.9,
		)
		if (targets.length === 0) return

		targets.forEach((el) => el.classList.add("pop-armed"))

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue
					entry.target.classList.remove("pop-armed")
					entry.target.classList.add("pop-in")
					observer.unobserve(entry.target)
				}
			},
			{ rootMargin: "0px 0px -10% 0px" },
		)
		targets.forEach((el) => observer.observe(el))

		return () => {
			observer.disconnect()
			targets.forEach((el) => el.classList.remove("pop-armed"))
		}
	}, [selector])
}
