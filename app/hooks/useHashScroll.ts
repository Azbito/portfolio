import { useEffect } from "react"

/**
 * In-page links (`<a href="#work">`) scroll to their section directly.
 *
 * Left to the browser, the hash change reaches Remix as a navigation and its
 * scroll restoration jumps the page back, so some links silently did nothing.
 * The URL is left alone for the same reason.
 */
export function useHashScroll() {
	useEffect(() => {
		const onClick = (event: MouseEvent) => {
			if (
				event.defaultPrevented ||
				event.button !== 0 ||
				event.metaKey ||
				event.ctrlKey ||
				event.shiftKey ||
				event.altKey
			) {
				return
			}

			if (!(event.target instanceof Element)) return
			const link = event.target.closest("a")
			const href = link?.getAttribute("href")
			if (!href || !href.startsWith("#") || href.length < 2) return

			const target = document.getElementById(href.slice(1))
			if (!target) return

			event.preventDefault()
			const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
			const behavior = reduced.matches ? "auto" : "smooth"

			// "#top" means the top of the page, not the hero cell under the nav.
			if (href === "#top") {
				window.scrollTo({ top: 0, behavior })
				return
			}

			target.scrollIntoView({ behavior, block: "start" })
		}

		document.addEventListener("click", onClick)
		return () => document.removeEventListener("click", onClick)
	}, [])
}
