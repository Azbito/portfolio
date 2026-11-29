import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "~/hooks/useTheme"

export function ModeToggle() {
	const { toggleTheme } = useTheme()

	return (
		<button
			type="button"
			onClick={toggleTheme}
			className="sq-btn !size-9"
			aria-label="Light / dark"
		>
			<SunIcon className="h-4 w-4 dark:hidden" />
			<MoonIcon className="hidden h-4 w-4 dark:block" />
		</button>
	)
}
