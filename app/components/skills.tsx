import { technologies, TechGroup, TECH_GROUP_ORDER } from "~/_data/technologies"
import { SectionHeading } from "./section-heading"
import { useTranslation } from "~/hooks/useTranslation"
import { TranslationKeys } from "~/i18n"

export function Skills() {
	const { t } = useTranslation()

	const grouped = TECH_GROUP_ORDER.map((group: TechGroup) => ({
		group,
		items: technologies.filter((item) => item.group === group),
	})).filter((entry) => entry.items.length > 0)

	return (
		<section id="stack" className="w-full scroll-mt-24 pt-32">
			<SectionHeading
				code="STK"
				title={t("skills")}
				count={`${technologies.length} ${t("unitTools")}`}
			/>

			<div className="mt-12 border-b border-line">
				{grouped.map((entry) => (
					<div
						key={entry.group}
						className="record grid gap-x-5 gap-y-3 py-6 sm:grid-cols-[8.5rem_1fr]"
					>
						<h3 className="meta sm:pt-1.5">
							{t(entry.group as TranslationKeys)}
						</h3>
						<ul className="flex flex-wrap gap-1.5">
							{entry.items.map((item) => (
								<li key={item.id} className="tag">
									{item.name}
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</section>
	)
}
