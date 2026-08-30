import { SafeHTML } from "~/components/safe-html"
import { SectionHeading } from "~/components/section-heading"
import { useTranslation } from "~/hooks/useTranslation"

export function About() {
	const { t } = useTranslation()

	return (
		<section id="about" className="w-full scroll-mt-24 pt-32">
			<SectionHeading code="ABT" title={t("about")} />
			<SafeHTML
				className="prose-body mt-10 text-base sm:text-lg"
				content={t("history")}
			/>
		</section>
	)
}
