import { useState } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock } from "lucide-react"

import { projects, ProjectsProps } from "~/_data/projects"
import { SafeHTML } from "./safe-html"
import { useTranslation } from "~/hooks/useTranslation"
import { TranslationKeys } from "~/i18n"
import { cn } from "~/lib/utils"

/** Cover colours cycle so neighbouring projects never look the same. */
const COVERS = ["bg-pink", "bg-lime", "bg-purple", "bg-yellow"] as const

function ProjectSlide({
	project,
	index,
	description,
}: {
	project: ProjectsProps
	index: number
	description: string
}) {
	const { t } = useTranslation()
	const [expanded, setExpanded] = useState(false)
	const [anchor, ...rest] = project.technologies

	return (
		<article className="slide-in border-[3px] border-rule bg-cell shadow-[6px_6px_0_var(--rule)]">
			<div
				className={cn(
					"relative flex h-36 items-end justify-between border-b-[3px] border-rule p-4 sm:h-44",
					COVERS[index % COVERS.length],
				)}
			>
				<span
					aria-hidden
					className="display text-[clamp(2.5rem,9vw,4.5rem)] leading-none text-white [-webkit-text-stroke:0.1em_#000] [paint-order:stroke_fill]"
				>
					{String(index + 1).padStart(2, "0")}
				</span>
				<span className="chip chip-on-color">{anchor}</span>
			</div>

			<div className="p-5 sm:p-6">
				<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
					<h3 className="display text-sm sm:text-base">
						{project.title}
					</h3>
					{project.private && (
						<span className="chip">
							<Lock className="h-3 w-3" />
							{t("privateLabel")}
						</span>
					)}
				</div>

				{description.includes("<") ? (
					<SafeHTML
						className={cn(
							"prose-body mt-3 text-sm sm:text-base",
							!expanded && "line-clamp-5",
						)}
						content={description}
					/>
				) : (
					<p
						className={cn(
							"prose-body mt-3 text-sm sm:text-base",
							!expanded && "line-clamp-5",
						)}
					>
						{description}
					</p>
				)}

				<button
					type="button"
					onClick={() => setExpanded((value) => !value)}
					aria-expanded={expanded}
					className="link-quiet mt-2"
				>
					{expanded ? t("readLess") : t("readMore")}
				</button>

				{rest.length > 0 && (
					<ul className="mt-4 flex flex-wrap gap-2">
						{rest.map((technology) => (
							<li key={technology} className="chip">
								{technology}
							</li>
						))}
					</ul>
				)}

				<div className="mt-5">
					{project.href ? (
						<a
							href={project.href}
							target="_blank"
							rel="noopener noreferrer"
							className="btn btn-sm"
						>
							{project.private ? t("site") : t("sourceCode")}
							<ArrowUpRight className="h-3.5 w-3.5" />
						</a>
					) : (
						<p className="meta !normal-case !tracking-normal">
							{t("privateSourceCode")}
						</p>
					)}
				</div>
			</div>
		</article>
	)
}

/** One project at a time, with arrows and dots. */
export function Projects() {
	const { t } = useTranslation()
	const [current, setCurrent] = useState(0)

	const go = (delta: number) =>
		setCurrent(
			(value) => (value + delta + projects.length) % projects.length,
		)

	const project = projects[current]

	return (
		<section
			id="work"
			className="cell scroll-mt-4 p-5 sm:p-8 md:col-span-6 xl:col-span-5"
		>
			<div className="flex flex-wrap items-center justify-between gap-4">
				<div>
					<h2 className="label text-base sm:text-lg">
						{t("projects")}
					</h2>
					<p className="meta mt-2">
						{current + 1} / {projects.length} {t("unitProjects")}
					</p>
				</div>
				<div className="flex gap-3">
					<button
						type="button"
						onClick={() => go(-1)}
						aria-label={t("previous")}
						className="sq-btn sq-btn-pink"
					>
						<ChevronLeft className="h-5 w-5" />
					</button>
					<button
						type="button"
						onClick={() => go(1)}
						aria-label={t("next")}
						className="sq-btn sq-btn-pink"
					>
						<ChevronRight className="h-5 w-5" />
					</button>
				</div>
			</div>

			<div className="mt-6" aria-live="polite">
				<ProjectSlide
					key={project.key}
					project={project}
					index={current}
					description={t(project.key as TranslationKeys)}
				/>
			</div>

			<div className="mt-6 flex justify-center gap-3">
				{projects.map((item, index) => (
					<button
						key={item.key}
						type="button"
						onClick={() => setCurrent(index)}
						aria-label={item.title}
						aria-current={index === current}
						className={cn(
							"size-4 border-[3px] border-rule",
							index === current ? "bg-pink" : "bg-cell",
						)}
					/>
				))}
			</div>
		</section>
	)
}
