import { useId, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ChevronDown } from "lucide-react"

import { experiences, ExperiencesProps, LogoPlate } from "~/_data/experience"
import { SafeHTML } from "./safe-html"
import { SectionHeading } from "./section-heading"
import { useTranslation } from "~/hooks/useTranslation"
import { TranslationKeys } from "~/i18n"
import { cn } from "~/lib/utils"
import {
	formatDuration,
	formatMonthYear,
	formatYear,
	monthsBetween,
} from "~/utils/date"

function CompanyMark({
	icon,
	plate,
	flipMark,
}: Pick<ExperiencesProps, "icon" | "plate" | "flipMark">) {
	return (
		<div
			className={cn(
				"flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line",
				plate === LogoPlate.WHITE
					? "bg-white"
					: "bg-[#14151c] dark:bg-white",
			)}
		>
			{typeof icon === "string" ? (
				<img
					src={icon}
					alt=""
					className={cn(
						"h-9 w-9 object-contain",
						flipMark && "brightness-200 dark:brightness-0",
					)}
				/>
			) : (
				icon
			)}
		</div>
	)
}

function ExperienceRecord({
	description,
	...item
}: ExperiencesProps & { description: string }) {
	const [expanded, setExpanded] = useState(false)
	const { t, language } = useTranslation()
	const reduced = useReducedMotion()
	const panelId = useId()

	const isCurrent = item.endTime === "now"
	const months = monthsBetween(item.startTime, item.endTime)

	const range = `${formatYear(item.startTime)} — ${
		isCurrent ? t("present").toUpperCase() : formatYear(item.endTime)
	}`
	const preciseRange = `${formatMonthYear(item.startTime, language)} — ${
		isCurrent ? t("present") : formatMonthYear(item.endTime, language)
	}`

	return (
		<article className="record">
			<button
				type="button"
				onClick={() => setExpanded((value) => !value)}
				aria-expanded={expanded}
				aria-controls={panelId}
				className="record-interactive grid w-full grid-cols-[1fr_auto] items-start gap-x-5 gap-y-4 px-2 py-7 text-left sm:grid-cols-[8.5rem_1fr_auto]"
			>
				<div className="order-3 sm:order-1 sm:pt-1">
					<p className="meta">{range}</p>
					<p className="meta mt-1 text-dim/70">
						{formatDuration(months, {
							year: t("durationYear"),
							years: t("durationYears"),
							month: t("durationMonth"),
							months: t("durationMonths"),
						})}
					</p>
				</div>

				<div className="order-1 flex items-center gap-4 sm:order-2">
					<CompanyMark
						icon={item.icon}
						plate={item.plate}
						flipMark={item.flipMark}
					/>
					<div className="min-w-0">
						<div className="flex flex-wrap items-center gap-x-3 gap-y-1">
							<h3 className="display-sm text-xl sm:text-2xl">
								{item.title}
							</h3>
							{isCurrent && (
								<span className="tag tag-accent uppercase">
									<span
										aria-hidden
										className="animate-live size-1.5 rounded-full bg-accent"
									/>
									{t("current")}
								</span>
							)}
						</div>
						<p className="mt-1 text-sm text-dim">
							{t(item.role as TranslationKeys)}
						</p>
					</div>
				</div>

				<span
					aria-hidden
					className="order-2 flex size-9 items-center justify-center rounded-md border border-line text-dim sm:order-3 sm:mt-1"
				>
					<ChevronDown
						className={cn(
							"h-4 w-4 transition-transform duration-300",
							expanded && "rotate-180",
						)}
					/>
				</span>
			</button>

			<motion.div
				id={panelId}
				initial={false}
				animate={{ height: expanded ? "auto" : 0 }}
				transition={{
					duration: reduced ? 0 : 0.42,
					ease: [0.22, 1, 0.36, 1],
				}}
				className="overflow-hidden"
			>
				<div className="grid gap-6 px-2 pb-8 sm:grid-cols-[8.5rem_1fr] sm:gap-x-5">
					<p className="meta hidden sm:block">{preciseRange}</p>

					<div className="min-w-0">
						<p className="meta mb-4 sm:hidden">{preciseRange}</p>

						{description && (
							<SafeHTML
								className="prose-body text-sm sm:text-base"
								content={description}
							/>
						)}

						<div className="mt-6 flex flex-wrap gap-1.5">
							{item.technologies.map((technology) => (
								<span key={technology} className="tag">
									{technology}
								</span>
							))}
						</div>

						{item.links.length > 0 && (
							<div className="mt-6 flex flex-wrap gap-5">
								{item.links.map((link) => (
									<a
										key={link.url}
										href={link.url}
										target="_blank"
										rel="noopener noreferrer"
										className="link-quiet"
									>
										{link.icon}
										{link.label}
									</a>
								))}
							</div>
						)}
					</div>
				</div>
			</motion.div>
		</article>
	)
}

export function ProfessionalExperience() {
	const { t } = useTranslation()

	const ordered = [...experiences].sort((a, b) => {
		const aTime =
			a.endTime === "now" ? Date.now() : new Date(a.endTime).getTime()
		const bTime =
			b.endTime === "now" ? Date.now() : new Date(b.endTime).getTime()
		return bTime - aTime
	})

	return (
		<section id="experience" className="w-full scroll-mt-24 pt-32">
			<SectionHeading
				code="EXP"
				title={t("professionalExperience")}
				count={`${String(ordered.length).padStart(2, "0")} ${t("unitCompanies")}`}
			/>

			<div className="mt-12 border-b border-line">
				{ordered.map((item) => (
					<ExperienceRecord
						{...item}
						key={item.key}
						description={t(item.key as TranslationKeys)}
					/>
				))}
			</div>
		</section>
	)
}
