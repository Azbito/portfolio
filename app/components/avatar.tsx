export function Avatar({ src }: { src: string }) {
	return (
		<div className="relative">
			<div
				aria-hidden
				className="absolute -inset-4 rounded-[99rem] bg-brand-primary/40 blur-2xl -z-10 animate-brand-pulse"
			/>
			<div className="min-w-62 max-w-62 h-90 shadow-[0_24px_60px_-12px_var(--brand-primary-darker)] rounded-tl-[16rem] rounded-tr-[99rem] rounded-b-[99rem] overflow-hidden flex items-end justify-center bg-brand-primary ring-1 ring-white/20 transition-transform duration-500 hover:-translate-y-1">
				<img src={src} alt="" className="w-auto h-80" />
			</div>
		</div>
	)
}
