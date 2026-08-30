import { useCallback, useEffect, useState } from "react"

const Theme = {
	LIGHT: "light",
	DARK: "dark",
} as const

type Theme = (typeof Theme)[keyof typeof Theme]

const THEME_KEY = "theme"

const readInitialTheme = (): Theme => {
	if (typeof document === "undefined") return Theme.LIGHT

	return document.documentElement.classList.contains(Theme.DARK)
		? Theme.DARK
		: Theme.LIGHT
}

const applyTheme = (theme: Theme) => {
	const root = document.documentElement
	root.classList.remove(Theme.LIGHT, Theme.DARK)
	root.classList.add(theme)
	root.style.colorScheme = theme
}

export function useTheme() {
	// The inline script in root.tsx already picked a theme before paint; this
	// only mirrors it into React state.
	const [theme, setThemeState] = useState<Theme>(Theme.LIGHT)

	useEffect(() => {
		setThemeState(readInitialTheme())
	}, [])

	const setTheme = useCallback((next: Theme) => {
		setThemeState(next)
		applyTheme(next)
		try {
			localStorage.setItem(THEME_KEY, next)
		} catch {
			// Storage can be blocked; the theme still applies for this visit.
		}
	}, [])

	const toggleTheme = useCallback(() => {
		setTheme(readInitialTheme() === Theme.DARK ? Theme.LIGHT : Theme.DARK)
	}, [setTheme])

	return { theme, setTheme, toggleTheme }
}
