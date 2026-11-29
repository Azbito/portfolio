import { Github, Linkedin, Mail } from "lucide-react"

import { links } from "~/_data/links"
import { CopyEmailButton, EMAIL } from "./copy-email-button"
import { PixelRunner, PixelSparkle, Starburst } from "./pixel-scenery"
import { useTranslation } from "~/hooks/useTranslation"

const social = {
	GitHub: Github,
	LinkedIn: Linkedin,
} as const

/** Purple call-to-action cell, with the starburst sticker in its corner. */
export function ContactCta() {
	const { t } = useTranslation()

	return (
		<section
			id="contact"
			className="cell-purple grid-purple relative flex scroll-mt-4 flex-col items-start gap-6 overflow-hidden p-6 sm:p-8 md:col-span-6 xl:col-span-4"
		>
			<h2 className="display text-base leading-relaxed text-white sm:text-lg">
				{t("contactTitle")}
			</h2>
			<p className="max-w-[28ch] text-base text-white/90">
				{t("contactBody")}
			</p>
			<a href={`mailto:${EMAIL}`} className="btn">
				{t("getInTouch")}
			</a>
			<CopyEmailButton className="btn-sm" />

			<PixelSparkle className="right-8 top-8" pixel={5} />
			<PixelSparkle className="right-24 top-24" pixel={3} delay={0.7} />
			<Starburst className="spin-steps pointer-events-none absolute -bottom-8 -right-8 size-36" />
		</section>
	)
}

export function SiteFooter() {
	const { t } = useTranslation()

	return (
		<>
			<div className="cell col-span-full px-4">
				<PixelRunner />
			</div>
			<footer className="frame-grid col-span-full grid-cols-[auto_1fr_auto] max-sm:grid-cols-[1fr_auto]">
				<p className="cell-lime label flex items-center gap-2 px-4 py-3">
					<span aria-hidden>{"</>"}</span>
					{t("name")}
				</p>
				<p className="cell hidden items-center justify-center px-3 text-center text-sm sm:flex">
					© {new Date().getFullYear()} {t("name")} · {t("builtWith")}
				</p>
				<div className="cell flex items-center gap-2 px-3 py-2">
					{links
						.filter((link) => link.href)
						.map((link) => {
							const Icon =
								social[link.name as keyof typeof social]
							if (!Icon) return null

							return (
								<a
									key={link.id}
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={link.name}
									className="sq-btn !size-9"
								>
									<Icon className="h-4 w-4" />
								</a>
							)
						})}
					<a
						href={`mailto:${EMAIL}`}
						aria-label="E-mail"
						className="sq-btn !size-9"
					>
						<Mail className="h-4 w-4" />
					</a>
				</div>
			</footer>
		</>
	)
}
