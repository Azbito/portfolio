import { useContext } from "react"
import { TranslationContext } from "~/contexts/translation"
import { Language, translations, TranslationKeys } from "~/i18n"

const FALLBACK_LANGUAGE: Language = "pt"

export function useTranslation() {
	const context = useContext(TranslationContext)

	const language = context?.language ?? FALLBACK_LANGUAGE
	const setLanguage = context?.setLanguage ?? (() => {})

	return {
		t: (key: TranslationKeys) => translations[language][key],
		language,
		setLanguage,
	}
}
