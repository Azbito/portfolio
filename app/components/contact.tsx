import { ArrowUpRight, Github, Linkedin } from "lucide-react"

import { links } from "~/_data/links"
import { CopyEmailButton, EMAIL } from "./copy-email-button"
import { SectionHeading } from "./section-heading"
import { useTranslation } from "~/hooks/useTranslation"

const social = {
	GitHub: Github,
	LinkedIn: Linkedin,
} as const

export function Contact() {
	const { t } = useTranslation()

	return (
		<section id="contact" className="w-full scroll-mt-24 pt-32">
			<SectionHeading code="CTC" title={t("contactMe")} />

			<div className="mt-12 grid gap-x-5 gap-y-8 sm:grid-cols-[8.5rem_1fr]">
				<p className="meta sm:pt-3">E-mail</p>

				<div className="min-w-0">
					<h3 className="display text-[clamp(2rem,5vw,3.5rem)]">
						{t("contactTitle")}
					</h3>
					<p className="prose-body mt-5">{t("contactBody")}</p>

					<div className="mt-8 flex flex-wrap items-center gap-3">
						<a href={`mailto:${EMAIL}`} className="btn-accent">
							{EMAIL}
						</a>
						<CopyEmailButton />
					</div>

					<div className="mt-8 flex flex-wrap gap-6">
						{links
							.filter((link) => link.href)
							.map((link) => {
								const Icon =
									social[link.name as keyof typeof social]

								return (
									<a
										key={link.id}
										href={link.href}
										target="_blank"
										rel="noopener noreferrer"
										className="link-quiet"
									>
										{Icon && (
											<Icon className="h-3.5 w-3.5" />
										)}
										{link.name}
										<ArrowUpRight className="h-3 w-3" />
									</a>
								)
							})}
					</div>
				</div>
			</div>

			<footer className="mt-24 flex flex-col gap-2 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
				<p className="meta">
					© {new Date().getFullYear()} {t("name")}
				</p>
				<p className="meta">{t("builtWith")}</p>
			</footer>
		</section>
	)
}
