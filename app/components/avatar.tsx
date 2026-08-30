import { cn } from "~/lib/utils"

type PortraitProps = {
	src: string
	caption: string
	className?: string
}

export function Portrait({ src, caption, className }: PortraitProps) {
	return (
		<figure className={cn("group w-full", className)}>
			<div className="relative aspect-4/5 overflow-hidden rounded-lg border border-line bg-ground-sunk">
				<span
					aria-hidden
					className="absolute inset-0 bg-linear-to-b from-accent-soft to-transparent"
				/>
				<img
					src={src}
					alt=""
					className="relative h-full w-full object-contain object-bottom saturate-[0.9] transition duration-500 group-hover:saturate-100"
				/>
				<span
					aria-hidden
					className="rule-accent absolute inset-x-0 bottom-0 h-px"
				/>
			</div>
			<figcaption className="meta mt-3">{caption}</figcaption>
		</figure>
	)
}
