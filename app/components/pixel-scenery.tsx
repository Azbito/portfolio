import { PixelSprite } from "./pixel-sprite"

const PAC_OPEN = [
	"..00000..",
	".0yyyyy0.",
	"0yyyyy00.",
	"0yyyy0...",
	"0yyy0....",
	"0yyyy0...",
	"0yyyyy00.",
	".0yyyyy0.",
	"..00000..",
] as const
const PAC_SHUT = [
	"..00000..",
	".0yyyyy0.",
	"0yyyyyyy0",
	"0yyyyyyy0",
	"0yyy0000.",
	"0yyyyyyy0",
	"0yyyyyyy0",
	".0yyyyy0.",
	"..00000..",
] as const
const PAC_PALETTE = { "0": "#000000", y: "#ffd23f" } as const

const GHOST_A = [
	"...0000...",
	"..0rrrr0..",
	".0rrrrrr0.",
	"0rwwrrwwr0",
	"0rwbrrwbr0",
	"0rrrrrrrr0",
	"0rrrrrrrr0",
	"0r0rr0rr00",
] as const
const GHOST_B = [
	"...0000...",
	"..0rrrr0..",
	".0rrrrrr0.",
	"0rwwrrwwr0",
	"0rwbrrwbr0",
	"0rrrrrrrr0",
	"0rrrrrrrr0",
	"00r00rr0r0",
] as const
const GHOST_PALETTE = {
	"0": "#000000",
	r: "#ff7a9c",
	w: "#ffffff",
	b: "#1a1aa6",
} as const

/*
 * The user's own creature: a TV-headed robot, 7x8, drawn on a grid and mapped
 * onto the four shades of the original Game Boy (DMG) screen.
 *   0 frame   l face, shaded side   w face, lit side   e eyes
 *   a left leg   b right leg
 */
const PET_OPEN = [
	".00000.",
	"0lllww0",
	"0llewe0",
	"0llewe0",
	"0llwww0",
	".00000.",
	"..a.b..",
	"..aabb.",
] as const
/** Same sprite with the eyes' top row closed: the blink frame. */
const PET_BLINK = [
	".00000.",
	"0lllww0",
	"0llwww0",
	"0llewe0",
	"0llwww0",
	".00000.",
	"..a.b..",
	"..aabb.",
] as const

export const GAMEBOY = {
	darkest: "#0f380f",
	dark: "#306230",
	light: "#8bac0f",
	lightest: "#9bbc0f",
} as const

const PET_PALETTE = {
	"0": GAMEBOY.dark,
	l: GAMEBOY.light,
	w: GAMEBOY.lightest,
	e: GAMEBOY.darkest,
	a: GAMEBOY.light,
	b: GAMEBOY.dark,
} as const

/** The creature, blinking now and then. Sized by `pixel` (7x8 grid). */
export function PixelPet({ pixel = 6 }: { pixel?: number }) {
	return (
		<span
			role="img"
			aria-label="Pixel robot mascot"
			className="relative block"
			style={{ width: pixel * 7, height: pixel * 8 }}
		>
			<span className="absolute inset-0">
				<PixelSprite
					rows={PET_OPEN}
					palette={PET_PALETTE}
					pixel={pixel}
				/>
			</span>
			<span className="pet-blink absolute inset-0">
				<PixelSprite
					rows={PET_BLINK}
					palette={PET_PALETTE}
					pixel={pixel}
				/>
			</span>
		</span>
	)
}

/** Game Boy LCD, inverted: the DMG darkest green behind, so the lit face reads. */
export function PetScreen({ pixel = 6 }: { pixel?: number }) {
	return (
		<div
			className="bob border-[3px] border-black p-2 shadow-[4px_4px_0_#000]"
			style={{ backgroundColor: GAMEBOY.darkest }}
		>
			<PixelPet pixel={pixel} />
		</div>
	)
}

/** Pac-Man chasing a ghost along a row of pellets. */
export function PixelRunner() {
	return (
		<div aria-hidden className="relative h-12 overflow-hidden">
			<div className="pellets absolute inset-x-0 top-1/2 h-1 -translate-y-1/2" />
			<div className="runner absolute top-1/2 -translate-y-1/2">
				<span className="relative block size-9">
					<span className="chomp-a absolute inset-0">
						<PixelSprite
							rows={PAC_OPEN}
							palette={PAC_PALETTE}
							pixel={4}
						/>
					</span>
					<span className="chomp-b absolute inset-0">
						<PixelSprite
							rows={PAC_SHUT}
							palette={PAC_PALETTE}
							pixel={4}
						/>
					</span>
				</span>
			</div>
			<div className="ghost absolute top-1/2 -translate-y-1/2">
				<span className="relative block h-8 w-10">
					<span className="chomp-a absolute inset-0">
						<PixelSprite
							rows={GHOST_A}
							palette={GHOST_PALETTE}
							pixel={4}
						/>
					</span>
					<span className="chomp-b absolute inset-0">
						<PixelSprite
							rows={GHOST_B}
							palette={GHOST_PALETTE}
							pixel={4}
						/>
					</span>
				</span>
			</div>
		</div>
	)
}

/** A spiky sticker, turning in clicks. Decorative. */
export function Starburst({ className }: { className?: string }) {
	const points = Array.from({ length: 24 }, (_, i) => {
		const angle = (i / 24) * Math.PI * 2 - Math.PI / 2
		const radius = i % 2 === 0 ? 48 : 30
		return `${(50 + Math.cos(angle) * radius).toFixed(2)},${(50 + Math.sin(angle) * radius).toFixed(2)}`
	}).join(" ")

	return (
		<svg
			aria-hidden
			viewBox="0 0 100 100"
			className={className}
			shapeRendering="crispEdges"
		>
			<polygon
				points={points}
				fill="#ff7a9c"
				stroke="#000"
				strokeWidth="3"
				strokeLinejoin="miter"
			/>
		</svg>
	)
}

const SPARK = ["..w..", "..w..", "wwwww", "..w..", "..w.."] as const

/** A four-point pixel sparkle that blinks on and off. */
export function PixelSparkle({
	color = "#ffffff",
	pixel = 4,
	delay = 0,
	className,
}: {
	color?: string
	pixel?: number
	delay?: number
	className?: string
}) {
	return (
		<span
			aria-hidden
			className={`twinkle absolute ${className ?? ""}`}
			style={{ animationDelay: `${delay}s` }}
		>
			<PixelSprite rows={SPARK} palette={{ w: color }} pixel={pixel} />
		</span>
	)
}
