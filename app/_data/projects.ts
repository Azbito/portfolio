interface HrefProps {
	name: string
	href: string
}

export interface ProjectsProps {
	title: string
	key: string
	technologies: string[]
	href?: string
	links?: HrefProps[]
	private: boolean
}

export const projects: ProjectsProps[] = [
	{
		title: "RedePet",
		key: "project-redepet",
		technologies: ["QR Code", "Real-time", "Geolocation"],
		private: true,
	},
	{
		title: "NES Emulator",
		key: "project-nes",
		technologies: ["C++", "CPU6502", "JIT"],
		private: false,
		href: "https://github.com/Azbito/nes-emulator",
	},
	{
		title: "Chaosify",
		key: "project-chaosify",
		technologies: ["C++", "Assembly x86", "SHA-01"],
		private: true,
	},
	{
		title: "Chaosify Editor",
		key: "project-chaosify-editor",
		technologies: ["C++"],
		private: true,
	},
	{
		title: "ANS Data Processor",
		key: "project-ans",
		private: false,
		technologies: [
			"Python",
			"FastAPI",
			"VueJS",
			"PostgreSQL",
			"Cloudflare R2",
			"Docker",
		],
		href: "https://github.com/Azbito/ans-data-processor",
	},
	{
		title: "bood pdv",
		key: "project-bood-pdv",
		technologies: [
			"Javascript",
			"ElectronJS",
			"AWS Lambda",
			"AWS Gateway",
			"AWS S3",
		],
		private: true,
	},
	{
		title: "Metropole Garage",
		key: "project-metropole",
		private: false,
		technologies: [
			"Lua",
			"FiveM",
			"Typescript",
			"React",
			"MySQL",
			"Docker",
		],
		href: "https://github.com/Azbito/metropole-garage",
	},
]
