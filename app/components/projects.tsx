import { ArrowUpRight, Lock } from "lucide-react"

import { projects, ProjectsProps } from "~/_data/projects"
import { SafeHTML } from "./safe-html"
import { SectionHeading } from "./section-heading"
import { useTranslation } from "~/hooks/useTranslation"
import { TranslationKeys } from "~/i18n"

function ProjectRecord({
	description,
	...project
}: ProjectsProps & { description: string }) {
	const { t } = useTranslation()
	const [anchor, ...rest] = project.technologies

	return (
		<article className="record grid gap-x-5 gap-y-4 py-8 sm:grid-cols-[8.5rem_1fr]">
			<p className="meta sm:pt-2">{anchor}</p>

			<div className="min-w-0">
				<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
					<h3 className="display-sm text-xl sm:text-2xl">
						{project.title}
					</h3>
					{project.private && (
						<span className="tag uppercase">
							<Lock className="h-3 w-3" />
							{t("privateLabel")}
						</span>
					)}
				</div>

				{description.includes("<") ? (
					<SafeHTML
						className="prose-body mt-3 text-sm sm:text-base"
						content={description}
					/>
				) : (
					<p className="prose-body mt-3 text-sm sm:text-base">
						{description}
					</p>
				)}

				{rest.length > 0 && (
					<div className="mt-5 flex flex-wrap gap-1.5">
						{rest.map((technology) => (
							<span key={technology} className="tag">
								{technology}
							</span>
						))}
					</div>
				)}

				<div className="mt-5">
					{project.href ? (
						<a
							href={project.href}
							target="_blank"
							rel="noopener noreferrer"
							className="link-quiet"
						>
							{project.private ? t("site") : t("sourceCode")}
							<ArrowUpRight className="h-3.5 w-3.5" />
						</a>
					) : (
						<p className="meta normal-case tracking-normal">
							{t("privateSourceCode")}
						</p>
					)}
				</div>
			</div>
		</article>
	)
}

export function Projects() {
	const { t } = useTranslation()

	return (
		<section id="work" className="w-full scroll-mt-24 pt-32">
			<SectionHeading
				code="WRK"
				title={t("projects")}
				count={`${projects.length} ${t("unitProjects")}`}
			/>

			<div className="mt-12 border-b border-line">
				{projects.map((project) => (
					<ProjectRecord
						{...project}
						key={project.key}
						description={t(project.key as TranslationKeys)}
					/>
				))}
			</div>
		</section>
	)
}
