import { technologies } from "~/_data/technologies"

/** Scrolling band of tool names. Decorative: the same list is in the stack panel. */
export function Ticker() {
	const loop = [...technologies, ...technologies]

	return (
		<div
			aria-hidden
			className="ticker-wrap col-span-full overflow-hidden bg-black py-3 text-lime"
		>
			<div className="ticker flex w-max items-center whitespace-nowrap">
				{loop.map((item, index) => (
					<span
						key={`${item.id}-${index}`}
						className="label flex items-center"
					>
						<span className="px-5">{item.name}</span>
						<span className="text-pink">◆</span>
					</span>
				))}
			</div>
		</div>
	)
}
