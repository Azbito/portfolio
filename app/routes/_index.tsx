import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node"
import { About } from "~/components/about"
import { ContactCta, SiteFooter } from "~/components/contact"
import { ProfessionalExperience } from "~/components/experience"
import { Hero } from "~/components/hero"
import { Projects } from "~/components/projects"
import { Ticker } from "~/components/ticker"
import { useHashScroll } from "~/hooks/useHashScroll"
import { usePopIn } from "~/hooks/usePopIn"
import { SiteNav } from "~/components/site-nav"
import { SkillsStrip, StackPanel } from "~/components/skills"
import { translations } from "~/i18n"

// Social scrapers reject relative image URLs, and the deploy domain is not
// known at build time — so the origin comes off the request.
export function loader({ request }: LoaderFunctionArgs) {
	return { origin: new URL(request.url).origin }
}

export const meta: MetaFunction<typeof loader> = ({ data }) => {
	const { name, role, tagline } = translations.pt
	const title = `${name} — ${role}`
	const origin = data?.origin ?? ""
	const image = `${origin}/og.png`

	return [
		{ title },
		{ name: "description", content: tagline },

		{ property: "og:type", content: "website" },
		{ property: "og:title", content: title },
		{ property: "og:description", content: tagline },
		{ property: "og:locale", content: "pt_BR" },
		{ property: "og:url", content: origin },
		{ property: "og:image", content: image },
		{ property: "og:image:width", content: "1200" },
		{ property: "og:image:height", content: "630" },
		{ property: "og:image:alt", content: title },

		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: title },
		{ name: "twitter:description", content: tagline },
		{ name: "twitter:image", content: image },
	]
}

export default function Index() {
	usePopIn("main .frame > .frame-grid > *")
	useHashScroll()

	return (
		<main className="mx-auto w-full max-w-[110rem] px-4 py-6 sm:px-8 sm:py-10">
			<div className="frame">
				<div className="frame-grid md:grid-cols-6 xl:grid-cols-12">
					<SiteNav />
					<Hero />
					<About />
					<SkillsStrip />
					<Ticker />
					<Projects />
					<ProfessionalExperience />
					<StackPanel />
					<ContactCta />
					<SiteFooter />
				</div>
			</div>
		</main>
	)
}
