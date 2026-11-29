import { ArrowRight } from "lucide-react"
import { technologies, TechGroup, TECH_GROUP_ORDER } from "~/_data/technologies"
import { useTranslation } from "~/hooks/useTranslation"
import { TranslationKeys } from "~/i18n"

/** Technologies shown as logos in the strip; the full list lives in the stack panel. */
const FEATURED = [
	"Typescript",
	"React",
	"NextJS",
	"NodeJS",
	"NestJS",
	"PostgreSQL",
	"Docker",
	"C++",
	"C#",
] as const

export function SkillsStrip() {
	const { t } = useTranslation()

	const featured = FEATURED.flatMap((name) =>
		technologies.filter((item) => item.name === name),
	)

	return (
		<section
			id="stack"
			aria-label={t("skills")}
			className="frame-grid col-span-full scroll-mt-4 md:grid-cols-[12rem_1fr]"
		>
			<h2 className="cell-purple label flex items-center gap-2 p-4 text-xs">
				{t("skills")}
				<ArrowRight className="h-4 w-4" />
			</h2>
			<ul className="cell grid grid-cols-3 gap-4 p-5 sm:grid-cols-5 lg:grid-cols-9">
				{featured.map((item) => (
					<li
						key={item.id}
						className="hop flex flex-col items-center gap-2 text-center"
					>
						<span className="grid size-12 place-items-center border-[3px] border-rule bg-white shadow-[3px_3px_0_var(--rule)]">
							<img
								src={item.icon}
								alt=""
								loading="lazy"
								className="size-8 object-contain"
							/>
						</span>
						<span className="meta !text-ink">{item.name}</span>
					</li>
				))}
			</ul>
		</section>
	)
}

/** Lime panel with every tool, grouped. */
export function StackPanel() {
	const { t } = useTranslation()

	const grouped = TECH_GROUP_ORDER.map((group: TechGroup) => ({
		group,
		items: technologies.filter((item) => item.group === group),
	})).filter((entry) => entry.items.length > 0)

	return (
		<aside className="cell-lime p-6 sm:p-8 md:col-span-6 xl:col-span-8">
			<h2 className="label text-base sm:text-lg">{t("technologies")}</h2>
			<p className="meta mt-2 !text-black/70">
				{technologies.length} {t("unitTools")}
			</p>

			<div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
				{grouped.map((entry) => (
					<div key={entry.group}>
						<h3 className="label mb-3 !text-[0.625rem]">
							{t(entry.group as TranslationKeys)}
						</h3>
						<ul className="flex flex-wrap gap-2">
							{entry.items.map((item) => (
								<li
									key={item.id}
									className="chip chip-on-color"
								>
									{item.name}
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</aside>
	)
}
