import { ArrowDownRight } from "lucide-react"
import Me from "~/assets/photos/me/2.png"
import { experiences } from "~/_data/experience"
import { Portrait } from "~/components/avatar"
import { CopyEmailButton } from "~/components/copy-email-button"
import { Reveal } from "~/components/reveal"
import { useTranslation } from "~/hooks/useTranslation"
import { TranslationKeys } from "~/i18n"
import { formatMonthYear } from "~/utils/date"

function SpecField({ label, value }: { label: string; value: string }) {
	return (
		<div className="border-t border-line py-4 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
			<dt className="meta">{label}</dt>
			<dd className="meta-value mt-1.5">{value}</dd>
		</div>
	)
}

export function Intro() {
	const { t, language } = useTranslation()

	const currentRole = experiences.find((item) => item.endTime === "now")
	const firstStart = experiences.reduce(
		(earliest, item) =>
			item.startTime < earliest ? item.startTime : earliest,
		experiences[0].startTime,
	)

	return (
		<section id="top" className="w-full scroll-mt-24 pt-20 sm:pt-28">
			<div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
				<Reveal className="order-2 lg:order-1 lg:col-span-8">
					<h1 className="display text-[clamp(2.75rem,8.5vw,6.5rem)]">
						{t("heroHeadline")}
					</h1>

					<p className="prose-body mt-8 text-lg">{t("tagline")}</p>

					<div className="mt-10 flex flex-wrap items-center gap-3">
						<a href="#work" className="btn-accent">
							{t("viewWork")}
							<ArrowDownRight className="h-4 w-4" />
						</a>
						<CopyEmailButton />
					</div>
				</Reveal>

				<Reveal
					className="order-1 max-w-64 lg:order-2 lg:col-span-4 lg:max-w-none lg:justify-self-end"
					delay={0.1}
				>
					<Portrait
						src={Me}
						caption={t("portraitCaption")}
						className="lg:w-64"
					/>
				</Reveal>
			</div>

			<Reveal delay={0.2}>
				<dl className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
					<SpecField
						label={t("fieldCurrent")}
						value={currentRole?.title ?? "—"}
					/>
					<SpecField
						label={t("fieldRole")}
						value={
							currentRole
								? t(currentRole.role as TranslationKeys)
								: "—"
						}
					/>
					<SpecField
						label={t("fieldSince")}
						value={formatMonthYear(firstStart, language)}
					/>
					<SpecField
						label={t("fieldFocus")}
						value={t("focusValue")}
					/>
				</dl>
			</Reveal>
		</section>
	)
}
