import { useTranslation } from "~/hooks/useTranslation"
import { cn } from "~/lib/utils"

const LANGUAGES = ["pt", "en"] as const

export function LanguageToggle() {
	const { language, setLanguage } = useTranslation()

	return (
		<button
			type="button"
			onClick={() => setLanguage(language === "en" ? "pt" : "en")}
			className="icon-button w-auto gap-1 px-2"
		>
			{LANGUAGES.map((code, index) => (
				<span key={code} className="flex items-center gap-1">
					{index > 0 && (
						<span aria-hidden className="text-dim/40">
							/
						</span>
					)}
					<span
						className={cn("meta", language === code && "text-ink")}
					>
						{code}
					</span>
				</span>
			))}
		</button>
	)
}
