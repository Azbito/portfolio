import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react"
import Me from "~/assets/photos/me/2.png"
import { links } from "~/_data/links"
import { Portrait } from "~/components/avatar"
import { CopyEmailButton, EMAIL } from "~/components/copy-email-button"
import { PetScreen, PixelSparkle } from "~/components/pixel-scenery"
import { Reveal } from "~/components/reveal"
import { useTranslation } from "~/hooks/useTranslation"

const social = {
	GitHub: Github,
	LinkedIn: Linkedin,
} as const

/** Hero row: grid-paper copy on the left, photo on a pink panel on the right. */
export function Hero() {
	const { t } = useTranslation()

	return (
		<>
			<Reveal
				id="top"
				className="cell grid-paper relative flex scroll-mt-4 flex-col items-start gap-8 p-6 sm:p-10 md:col-span-3 xl:col-span-5"
			>
				<div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10">
					<PetScreen pixel={8} />
				</div>

				<span className="badge">{t("helloBadge")}</span>

				<h1 className="display text-[clamp(1.75rem,4.4vw,3.25rem)]">
					{t("heroHeadline")}
					<span
						aria-hidden
						className="animate-live ml-1 inline-block h-[0.9em] w-[0.5em] translate-y-[0.1em] bg-pink"
					/>
				</h1>

				<p className="prose-body text-lg sm:text-xl">{t("tagline")}</p>

				<div className="flex flex-wrap items-center gap-4">
					<a href="#work" className="btn btn-lime">
						{t("viewWork")}
						<ArrowDownRight className="h-4 w-4" />
					</a>
					<CopyEmailButton />
				</div>

				<div>
					<p className="meta mb-3">{t("connectWith")}</p>
					<div className="flex gap-3">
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
										className="sq-btn"
									>
										<Icon className="h-4 w-4" />
									</a>
								)
							})}
						<a
							href={`mailto:${EMAIL}`}
							aria-label="E-mail"
							className="sq-btn"
						>
							<Mail className="h-4 w-4" />
						</a>
					</div>
				</div>
			</Reveal>

			<Reveal
				className="cell-pink relative flex items-center justify-center overflow-hidden p-6 sm:p-10 md:col-span-3 xl:col-span-4"
				delay={0.1}
			>
				<PixelSparkle className="left-6 top-10" pixel={5} />
				<PixelSparkle
					className="bottom-10 left-8"
					pixel={3}
					delay={0.5}
				/>
				<PixelSparkle
					className="bottom-14 right-8"
					pixel={4}
					delay={1}
				/>
				<PixelSparkle
					className="right-20 top-1/3"
					pixel={3}
					delay={0.8}
				/>
				<Portrait src={Me} caption={t("portraitCaption")} />
			</Reveal>
		</>
	)
}
