import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "~/hooks/useTheme"

export function ModeToggle() {
	const { toggleTheme } = useTheme()

	return (
		<button
			type="button"
			onClick={toggleTheme}
			className="icon-button"
			aria-label="Light / dark"
		>
			<SunIcon className="h-[1.05rem] w-[1.05rem] dark:hidden" />
			<MoonIcon className="hidden h-[1.05rem] w-[1.05rem] dark:block" />
		</button>
	)
}
