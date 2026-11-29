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
			className="fixed bottom-6 left-1/2 z-50 flex w-[min(22rem,calc(100vw-2rem))] -translate-x-1/2 items-center gap-3 border-[3px] border-rule bg-cell p-4 shadow-[6px_6px_0_var(--rule)] sm:left-auto sm:right-6 sm:translate-x-0"
		>
			<span className="grid size-9 shrink-0 place-items-center border-[3px] border-black bg-lime text-black">
				<Check className="h-4 w-4" />
			</span>
			<div className="flex flex-col">
				<span className="label">{popup.title}</span>
				<span className="text-base">{popup.description}</span>
			</div>
		</div>
	)
}
