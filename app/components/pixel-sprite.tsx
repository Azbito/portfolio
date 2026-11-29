type PixelSpriteProps = {
	/** One string per row; each character is a key into `palette`, "." is empty. */
	rows: readonly string[]
	palette: Readonly<Record<string, string>>
	/** CSS size of one sprite pixel. */
	pixel?: number
	className?: string
}

/** Renders a bitmap as crisp SVG rects, so sprites never blur at any zoom. */
export function PixelSprite({
	rows,
	palette,
	pixel = 4,
	className,
}: PixelSpriteProps) {
	const width = Math.max(...rows.map((row) => row.length))

	return (
		<svg
			aria-hidden
			viewBox={`0 0 ${width} ${rows.length}`}
			width={width * pixel}
			height={rows.length * pixel}
			shapeRendering="crispEdges"
			className={className}
		>
			{rows.flatMap((row, y) =>
				[...row].map((char, x) =>
					palette[char] ? (
						<rect
							key={`${x}-${y}`}
							x={x}
							y={y}
							width={1}
							height={1}
							fill={palette[char]}
						/>
					) : null,
				),
			)}
		</svg>
	)
}
