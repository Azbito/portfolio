import { ReactNode } from "react"
import { cn } from "~/lib/utils"

type RevealProps = {
	id?: string
	children: ReactNode
	className?: string
	delay?: number
}

/**
 * The page's one entrance animation, reserved for the hero. Pure CSS with
 * fill-mode `both`, so the content is in the markup and stays visible when
 * animations don't run.
 */
export function Reveal({ id, children, className, delay = 0 }: RevealProps) {
	return (
		<div
			id={id}
			className={cn("rise", className)}
			style={delay ? { animationDelay: `${delay}s` } : undefined}
		>
			{children}
		</div>
	)
}
