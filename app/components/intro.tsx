import Me from "~/assets/photos/me/2.png"
import { useTranslation } from "~/hooks/useTranslation"
import { Avatar } from "~/components/avatar"
import { BlurFade } from "./blur-fade"
import { useMediaQuery } from "~/hooks/useMediaQuery"
import { Card } from "./ui/card"
import { SafeHTML } from "./safe-html"
import { cn } from "~/lib/utils"

export function Intro() {
	const { t } = useTranslation()
	const mobile = useMediaQuery("(max-width: 1000px)")

	return (
		<div className="flex gap-4 w-full max-[1000px]:flex-col">
			{!mobile && (
				<BlurFade delay={0.4}>
					<Avatar src={Me} />
				</BlurFade>
			)}

			<div className="flex-1 min-w-0 flex items-start justify-between">
				<div className="flex flex-col w-full min-w-0">
					{!mobile && (
						<BlurFade delay={0.4}>
							<h1 className="text-5xl w-full font-bold tracking-tight text-brand-gradient leading-tight">
								{t("role")}
							</h1>
							<h2 className="mt-4 text-lg w-full">
								{t("iAm")}{" "}
								<strong className="bg-brand-primary text-white px-3 py-1 rounded-full inline-block shadow-[0_8px_24px_-6px_var(--brand-primary)] ring-1 ring-white/20">
									{t("name")}
								</strong>
							</h2>
						</BlurFade>
					)}
					{mobile && (
						<div className="flex flex-col w-full min-w-0 ">
							<BlurFade
								className="flex w-full gap-4 max-[570px]:flex-col"
								delay={0.4}
							>
								<Avatar src={Me} />
								<div className="flex flex-col flex-1 min-w-0 justify-end">
									<h1 className="text-4xl max-[700px]:text-2xl text-end font-bold tracking-tight text-brand-gradient leading-tight">
										{t("role")}
									</h1>
									<h2 className="mt-4 text-lg text-end">
										{t("iAm")}{" "}
										<strong className="bg-brand-primary px-2 py-2 rounded-full inline-block">
											{t("name")}
										</strong>
									</h2>
								</div>
							</BlurFade>
						</div>
					)}
					<BlurFade delay={0.6}>
						<h3 className="text-3xl font-bold mt-8 relative inline-block">
							<span className="relative z-10">{t("about")}</span>
							<span
								aria-hidden
								className="absolute -bottom-1 left-0 h-2 w-2/3 bg-brand-primary/30 rounded-full blur-sm"
							/>
						</h3>
						<Card className="w-full mt-3 p-8 backdrop-blur-sm bg-card/70 border-border/60 ring-brand-hover">
							<SafeHTML
								className={cn(
									mobile ? "text-start" : "text-end",
								)}
								content={t("history")}
							/>
						</Card>
					</BlurFade>
				</div>
			</div>
		</div>
	)
}
