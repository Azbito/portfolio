import { useEffect } from "react"
import { Check } from "lucide-react"
import { usePopUp } from "~/hooks/usePopUp"

export function Toast() {
	const { popup, setPopUp } = usePopUp()

	useEffect(() => {
		if (!popup.isVisible) return

		const timer = window.setTimeout(
			() => setPopUp((current) => ({ ...current, isVisible: false })),
			2600,
		)

		return () => window.clearTimeout(timer)
	}, [popup.isVisible, setPopUp])

	if (!popup.isVisible) return null

	return (
		<div
			role="status"
			aria-live="polite"
			className="panel-raised fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 px-4 py-3 shadow-lg sm:left-auto sm:right-6 sm:translate-x-0"
		>
			<Check className="h-4 w-4 shrink-0 text-accent" />
			<div className="flex flex-col">
				<span className="meta">{popup.title}</span>
				<span className="meta-value">{popup.description}</span>
			</div>
		</div>
	)
}
