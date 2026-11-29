import { PixelPhoto } from "./pixel-photo"

type PortraitProps = {
	src: string
	caption: string
}

const CODE = [
	["const", " dev", " = {"],
	["  code:", " 'TypeScript, C++',"],
	["  build:", " 'React, Remix',"],
	["  low:", " 'x86 asm, IDA',"],
	["  mood:", " 'debugging'"],
	["}", ""],
] as const

/**
 * Portrait on the pink panel: the photo sits in a lime-backed frame and a
 * purple "code card" overlaps its corner.
 */
export function Portrait({ src, caption }: PortraitProps) {
	return (
		<figure className="relative mx-auto w-full max-w-[22rem] py-6">
			<div className="relative ml-4">
				<span
					aria-hidden
					className="absolute -left-4 -top-4 size-full border-[3px] border-black bg-lime"
				/>
				<div className="relative aspect-4/5 overflow-hidden border-[3px] border-black bg-[#fffaf0]">
					<PixelPhoto
						src={src}
						alt={caption}
						className="absolute inset-0 h-full w-full"
					/>
				</div>
			</div>

			<div
				aria-hidden
				className="relative -mt-14 ml-auto w-[88%] border-[3px] border-black bg-purple p-3 font-mono text-[0.8125rem] leading-snug text-white shadow-[5px_5px_0_#000]"
			>
				{CODE.map((line, row) => (
					<div
						key={row}
						className="type-line w-fit whitespace-pre"
						style={{ animationDelay: `${0.5 + row * 0.45}s` }}
					>
						<span
							className={
								row === 0 ? "text-[#c6f24e]" : "text-[#ff9ec0]"
							}
						>
							{line[0]}
						</span>
						<span className="text-[#ffd23f]">{line[1]}</span>
					</div>
				))}
			</div>
			<figcaption className="sr-only">{caption}</figcaption>
		</figure>
	)
}
