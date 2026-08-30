import { Github, Linkedin } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip"
import { LanguageToggle } from "./language-toggle"
import { ModeToggle } from "./theme-toggle"
import { useTranslation } from "~/hooks/useTranslation"
import { links } from "~/_data/links"

const social = {
	GitHub: Github,
	LinkedIn: Linkedin,
} as const

export function SiteHeader() {
	const { t } = useTranslation()

	return (
		<header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-line bg-ground/80 backdrop-blur-xl">
			<div className="mx-auto flex h-full max-w-[78rem] items-center justify-between gap-4 px-4 sm:px-8">
				<a
					href="#top"
					className="flex items-center gap-3 rounded-sm"
					aria-label={t("name")}
				>
					<span
						aria-hidden
						className="h-4 w-1 rounded-full bg-accent"
					/>
					<span className="display-sm text-[0.95rem] uppercase">
						{t("name")}
					</span>
					<span
						aria-hidden
						className="hidden h-3.5 w-px bg-line-strong sm:block"
					/>
					<span className="meta hidden sm:block">{t("role")}</span>
				</a>

				<div className="flex items-center gap-1">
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

					<span
						aria-hidden
						className="mx-1.5 h-4 w-px bg-line-strong"
					/>

					{links
						.filter((link) => link.href)
						.map((link) => {
							const Icon =
								social[link.name as keyof typeof social]
							if (!Icon) return null

							return (
								<Tooltip key={link.id}>
									<TooltipTrigger asChild>
										<a
											href={link.href}
											target="_blank"
											rel="noopener noreferrer"
											className="icon-button"
											aria-label={link.name}
										>
											<Icon className="h-[1.05rem] w-[1.05rem]" />
										</a>
									</TooltipTrigger>
									<TooltipContent>{link.name}</TooltipContent>
								</Tooltip>
							)
						})}
				</div>
			</div>
		</header>
	)
}
