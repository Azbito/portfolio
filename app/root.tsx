import {
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from "@remix-run/react"
import type { LinksFunction } from "@remix-run/node"

import "./tailwind.css"
import { TranslationProvider } from "./contexts/translation"
import { PopUpProvider } from "./contexts/popup"
import { SiteHeader } from "./components/site-header"
import { ScrollMap } from "./components/scroll-map"
import { Toast } from "./components/toast"

export const links: LinksFunction = () => [
	{ rel: "preconnect", href: "https://fonts.googleapis.com" },
	{
		rel: "preconnect",
		href: "https://fonts.gstatic.com",
		crossOrigin: "anonymous",
	},
	{
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=IBM+Plex+Mono:wght@400;500;600&display=swap",
	},
]

// Runs before first paint so the stored theme never flashes the wrong ground.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.classList.add(t);document.documentElement.style.colorScheme=t}catch(e){}})()`

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="pt-BR" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1"
				/>
				{/* Paints the browser chrome to match whichever ground is showing. */}
				<meta
					name="theme-color"
					media="(prefers-color-scheme: light)"
					content="#eceef2"
				/>
				<meta
					name="theme-color"
					media="(prefers-color-scheme: dark)"
					content="#0a0a10"
				/>
				<Meta />
				<Links />
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body>
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	)
}

export default function App() {
	return (
		<TranslationProvider>
			<PopUpProvider>
				<SiteHeader />
				<ScrollMap />
				<Outlet />
				<Toast />
			</PopUpProvider>
		</TranslationProvider>
	)
}
