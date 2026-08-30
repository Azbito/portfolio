type SafeHTMLProps = {
	content: string
	className?: string
}

const ALLOWED_TAGS = ["b", "i", "strong", "p", "li", "br"] as const

const ALLOWED_TAG_PATTERN = new RegExp(
	`&lt;(/?)(${ALLOWED_TAGS.join("|")})(\\s[^&]*?)?/?&gt;`,
	"gi",
)

/**
 * Escapes the whole string, then restores only the handful of formatting tags
 * the translations use — attributes included are dropped. Runs identically on
 * the server and the client, so the copy is in the first paint.
 */
function sanitize(content: string): string {
	const escaped = content
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")

	return escaped.replace(
		ALLOWED_TAG_PATTERN,
		(_match, closing: string, tag: string) =>
			`<${closing}${tag.toLowerCase()}>`,
	)
}

export function SafeHTML({ content, className }: SafeHTMLProps) {
	return (
		<div
			className={className}
			dangerouslySetInnerHTML={{ __html: sanitize(content) }}
		/>
	)
}
