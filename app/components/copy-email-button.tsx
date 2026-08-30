import { Copy } from "lucide-react"
import { links } from "~/_data/links"
import { usePopUp } from "~/hooks/usePopUp"
import { useTranslation } from "~/hooks/useTranslation"
import { copyToClipboard } from "~/utils/clipboard"
import { cn } from "~/lib/utils"

export const EMAIL =
	links.find((link) => link.name === "Email")?.content ??
	"azbitomsg@proton.me"

export function CopyEmailButton({ className }: { className?: string }) {
	const { t } = useTranslation()
	const { setPopUp } = usePopUp()

	const handleCopy = async () => {
		const copied = await copyToClipboard(EMAIL)

		setPopUp({
			title: copied ? t("success") : t("copyFailed"),
			description: copied ? t("successCopy") : EMAIL,
			isVisible: true,
		})
	}

	return (
		<button
			type="button"
			onClick={handleCopy}
			className={cn("btn-outline", className)}
		>
			<Copy className="h-3.5 w-3.5" />
			{t("copyEmail")}
		</button>
	)
}
