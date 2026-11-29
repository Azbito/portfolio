import { SafeHTML } from "~/components/safe-html"
import { useTranslation } from "~/hooks/useTranslation"

export function About() {
	const { t } = useTranslation()

	return (
		<section
			id="about"
			className="cell flex scroll-mt-4 flex-col md:col-span-6 xl:col-span-3"
		>
			<h2 className="cell-pink label border-b-[3px] border-rule p-4 text-xs">
				{t("about")}
			</h2>
			<div className="flex-1 p-6 sm:p-8">
				<SafeHTML
					className="prose-body text-base"
					content={t("history")}
				/>
			</div>
		</section>
	)
}
