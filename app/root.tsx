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
		href: "https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400..700&family=Press+Start+2P&display=swap",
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
					content="#f4f2ec"
				/>
				<meta
					name="theme-color"
					media="(prefers-color-scheme: dark)"
					content="#15151c"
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
				<Outlet />
				<Toast />
			</PopUpProvider>
		</TranslationProvider>
	)
}
