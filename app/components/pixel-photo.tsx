import { useEffect, useRef } from "react"

type PixelPhotoProps = {
	src: string
	alt: string
	className?: string
}

/** Grid widths the photo resolves through, blockiest first. */
const STEPS = [8, 14, 24, 40, 64, 96, 140] as const
const STEP_MS = 130
/** Colour levels per channel — a light posterise for the 16-bit look. */
const LEVELS = 12
/** Canvas aspect (w:h) — matches the frame it sits in. */
const ASPECT = 4 / 5

function draw(
	target: HTMLCanvasElement,
	image: HTMLImageElement,
	columns: number,
) {
	const rows = Math.round(columns / ASPECT)
	const small = document.createElement("canvas")
	small.width = columns
	small.height = rows
	const sctx = small.getContext("2d", { willReadFrequently: true })
	if (!sctx) return

	// contain, bottom-aligned — same framing the plain <img> had.
	const scale = Math.min(
		columns / image.naturalWidth,
		rows / image.naturalHeight,
	)
	const w = image.naturalWidth * scale
	const h = image.naturalHeight * scale
	sctx.imageSmoothingEnabled = true
	sctx.drawImage(image, (columns - w) / 2, rows - h, w, h)

	const data = sctx.getImageData(0, 0, columns, rows)
	const px = data.data
	const stepSize = 255 / (LEVELS - 1)
	for (let i = 0; i < px.length; i += 4) {
		px[i] = Math.round(px[i] / stepSize) * stepSize
		px[i + 1] = Math.round(px[i + 1] / stepSize) * stepSize
		px[i + 2] = Math.round(px[i + 2] / stepSize) * stepSize
		// Hard alpha edge: no semi-transparent fringe on a pixel grid.
		px[i + 3] = px[i + 3] > 128 ? 255 : 0
	}
	sctx.putImageData(data, 0, 0)

	const ctx = target.getContext("2d")
	if (!ctx) return
	ctx.imageSmoothingEnabled = false
	ctx.clearRect(0, 0, target.width, target.height)
	ctx.drawImage(small, 0, 0, target.width, target.height)
}

/**
 * The portrait as pixel art. It loads like an interlaced GIF on a slow
 * connection — a few fat blocks that resolve in steps — and stops on a final
 * grid that is still clearly pixelated.
 */
export function PixelPhoto({ src, alt, className }: PixelPhotoProps) {
	const ref = useRef<HTMLCanvasElement>(null)

	useEffect(() => {
		const canvas = ref.current
		if (!canvas) return

		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
		const image = new Image()
		let timer = 0
		let cancelled = false

		image.onload = () => {
			if (cancelled) return
			let index = reduced.matches ? STEPS.length - 1 : 0

			const tick = () => {
				draw(canvas, image, STEPS[index])
				if (index < STEPS.length - 1) {
					index += 1
					timer = window.setTimeout(tick, STEP_MS)
				}
			}
			tick()
		}
		image.src = src

		return () => {
			cancelled = true
			window.clearTimeout(timer)
		}
	}, [src])

	return (
		<canvas
			ref={ref}
			role="img"
			aria-label={alt}
			width={320}
			height={400}
			className={className}
			style={{ imageRendering: "pixelated" }}
		/>
	)
}
