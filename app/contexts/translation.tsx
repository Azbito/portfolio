import {
	createContext,
	ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react"
import { Language } from "~/i18n"

interface TranslationContextType {
	language: Language
	setLanguage: (lang: Language) => void
}

const HTML_LANG = {
	pt: "pt-BR",
	en: "en",
} as const

const STORAGE_KEY = "language"

export const TranslationContext = createContext<
	TranslationContextType | undefined
>(undefined)

export function TranslationProvider({ children }: { children: ReactNode }) {
	const [language, setLanguageState] = useState<Language>("pt")

	useEffect(() => {
		const stored = localStorage.getItem(STORAGE_KEY)
		if (stored === "pt" || stored === "en") setLanguageState(stored)
	}, [])

	useEffect(() => {
		document.documentElement.lang = HTML_LANG[language]
	}, [language])

	const setLanguage = useCallback((next: Language) => {
		setLanguageState(next)
		try {
			localStorage.setItem(STORAGE_KEY, next)
		} catch {
			// Storage can be blocked; the choice still applies for this visit.
		}
	}, [])

	const value = useMemo(
		() => ({ language, setLanguage }),
		[language, setLanguage],
	)

	return (
		<TranslationContext.Provider value={value}>
			{children}
		</TranslationContext.Provider>
	)
}
