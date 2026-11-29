import { ArrowRight } from "lucide-react"
import { LanguageToggle } from "./language-toggle"
import { ModeToggle } from "./theme-toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip"
import { useTranslation } from "~/hooks/useTranslation"
import { TranslationKeys } from "~/i18n"

const LINKS = [
	{ href: "#about", labelKey: "about" },
	{ href: "#stack", labelKey: "skills" },
	{ href: "#work", labelKey: "projects" },
	{ href: "#experience", labelKey: "navExperience" },
] as const

/** Top bar: lime logo cell, links, toggles, purple contact cell. */
export function SiteNav() {
	const { t } = useTranslation()

	return (
		<nav
			aria-label={t("pageMap")}
			className="frame-grid col-span-full grid-cols-[auto_1fr_auto]"
		>
			<a
				href="#top"
				className="cell-lime label flex items-center gap-2 px-4 py-3"
			>
				<span aria-hidden>{"</>"}</span>
				{t("name")}
			</a>

			<div className="cell flex items-center justify-between gap-2 px-3">
				<ul className="hidden flex-1 items-center justify-center gap-5 lg:flex">
					{LINKS.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								className="label hover:bg-lime hover:text-black"
							>
								{t(link.labelKey as TranslationKeys)}
							</a>
						</li>
					))}
				</ul>

				<div className="ml-auto flex items-center gap-2 py-2">
					<Tooltip>
						<TooltipTrigger asChild>
							<span>
								<LanguageToggle />
							</span>
						</TooltipTrigger>
						<TooltipContent>{t("changeLanguage")}</TooltipContent>
					</Tooltip>
					<Tooltip>
						<TooltipTrigger asChild>
							<span>
								<ModeToggle />
							</span>
						</TooltipTrigger>
						<TooltipContent>{t("changeTheme")}</TooltipContent>
					</Tooltip>
				</div>
			</div>

			<a
				href="#contact"
				className="cell-purple label flex items-center gap-2 px-4 py-3 hover:brightness-110"
			>
				<span className="hidden sm:inline">{t("contactMe")}</span>
				<ArrowRight className="h-4 w-4" />
			</a>
		</nav>
	)
}
