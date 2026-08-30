import { cn } from "~/lib/utils"

type SectionHeadingProps = {
	code: string
	title: string
	count?: string
	className?: string
}

export function SectionHeading({
	code,
	title,
	count,
	className,
}: SectionHeadingProps) {
	return (
		<div className={cn("w-full", className)}>
			<div className="flex items-center gap-4">
				<span className="meta text-accent-ink">{code}</span>
				<span aria-hidden className="h-px flex-1 bg-line" />
				{count && <span className="meta">{count}</span>}
			</div>
			<h2 className="display-sm mt-5 text-3xl sm:text-4xl">{title}</h2>
		</div>
	)
}
