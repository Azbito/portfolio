import { useId, useState } from "react"
import { ChevronDown } from "lucide-react"

import { experiences, ExperiencesProps, LogoPlate } from "~/_data/experience"
import { SafeHTML } from "./safe-html"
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
				"flex size-11 shrink-0 items-center justify-center overflow-hidden border-[3px] border-rule shadow-[3px_3px_0_var(--rule)]",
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
						"h-8 w-8 object-contain",
						flipMark && "brightness-200 dark:brightness-0",
					)}
				/>
			) : (
				icon
			)}
		</div>
	)
}

function TimelineItem({
	description,
	...item
}: ExperiencesProps & { description: string }) {
	const [expanded, setExpanded] = useState(false)
	const { t, language } = useTranslation()
	const panelId = useId()

	const isCurrent = item.endTime === "now"
	const months = monthsBetween(item.startTime, item.endTime)

	const range = `${formatYear(item.startTime)} — ${
		isCurrent ? t("present").toUpperCase() : formatYear(item.endTime)
	}`
	const preciseRange = `${formatMonthYear(item.startTime, language)} — ${
		isCurrent ? t("present") : formatMonthYear(item.endTime, language)
	}`
	const duration = formatDuration(months, {
		year: t("durationYear"),
		years: t("durationYears"),
		month: t("durationMonth"),
		months: t("durationMonths"),
	})

	return (
		<li className="relative ml-2 min-w-0 border-l-[3px] border-ink pl-8">
			<span
				aria-hidden
				className={cn(
					"absolute -left-[11px] top-1.5 size-4 border-[3px] border-ink",
					isCurrent ? "animate-live bg-pink" : "bg-ink",
				)}
			/>

			<div className="flex items-start gap-4">
				<CompanyMark
					icon={item.icon}
					plate={item.plate}
					flipMark={item.flipMark}
				/>
				<div className="min-w-0 flex-1">
					<h3 className="display text-xs leading-relaxed sm:text-sm">
						{item.title}{" "}
						<span
							aria-hidden
							className="mr-2 hidden text-purple sm:inline"
						>
							•
						</span>
						<span className="block font-mono text-base normal-case sm:inline sm:text-lg">
							{t(item.role as TranslationKeys)}
						</span>
					</h3>
					<p className="meta mt-2">
						{range} · {duration}
						{isCurrent && (
							<span className="ml-2 bg-pink px-1.5 py-0.5 text-black">
								{t("current")}
							</span>
						)}
					</p>
				</div>
			</div>

			<div id={panelId} className="mt-4">
				{description && (
					<SafeHTML
						className={cn(
							"prose-body text-sm sm:text-base",
							!expanded && "line-clamp-3",
						)}
						content={description}
					/>
				)}

				{expanded && (
					<>
						<p className="meta mt-4">{preciseRange}</p>
						<ul className="mt-4 flex flex-wrap gap-2">
							{item.technologies.map((technology) => (
								<li key={technology} className="chip">
									{technology}
								</li>
							))}
						</ul>

						{item.links.length > 0 && (
							<div className="mt-4 flex flex-wrap gap-5">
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
					</>
				)}

				<button
					type="button"
					onClick={() => setExpanded((value) => !value)}
					aria-expanded={expanded}
					aria-controls={panelId}
					className="link-quiet mt-3"
				>
					{expanded ? t("readLess") : t("readMore")}
					<ChevronDown
						className={cn("h-4 w-4", expanded && "rotate-180")}
					/>
				</button>
			</div>
		</li>
	)
}

/** Pink label cell + timeline cell, as part of one row of the frame. */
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
		<section
			id="experience"
			className="cell flex scroll-mt-4 flex-col md:col-span-6 xl:col-span-7"
		>
			<h2 className="cell-pink label border-b-[3px] border-rule p-4 text-xs">
				{t("professionalExperience")}
			</h2>
			<div className="flex-1 p-6 sm:p-8">
				<ol className="grid gap-x-12 gap-y-10 xl:grid-cols-2">
					{ordered.map((item) => (
						<TimelineItem
							{...item}
							key={item.key}
							description={t(item.key as TranslationKeys)}
						/>
					))}
				</ol>
			</div>
		</section>
	)
}
