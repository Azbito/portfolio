import type { Language } from "~/i18n"

const LOCALES = {
	pt: "pt-BR",
	en: "en-US",
} as const

export const formatMonthYear = (dateStr: string, language: Language = "pt") =>
	new Intl.DateTimeFormat(LOCALES[language], {
		year: "numeric",
		month: "short",
		timeZone: "UTC",
	}).format(new Date(dateStr))

export const formatYear = (dateStr: string) =>
	String(new Date(dateStr).getUTCFullYear())

export const monthsBetween = (start: string, end: string) => {
	const from = new Date(start)
	const to = end === "now" ? new Date() : new Date(end)

	const months =
		(to.getUTCFullYear() - from.getUTCFullYear()) * 12 +
		(to.getUTCMonth() - from.getUTCMonth())

	return Math.max(1, months)
}

type DurationLabels = {
	year: string
	years: string
	month: string
	months: string
}

export const formatDuration = (months: number, labels: DurationLabels) => {
	const years = Math.floor(months / 12)
	const rest = months % 12

	const yearPart = `${years} ${years === 1 ? labels.year : labels.years}`
	const monthPart = `${rest} ${rest === 1 ? labels.month : labels.months}`

	if (years === 0) return monthPart
	if (rest === 0) return yearPart

	return `${yearPart} ${monthPart}`
}
