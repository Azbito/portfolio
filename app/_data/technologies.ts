import Fastify from "~/assets/icons/fastify.png"

export const TechGroup = {
	LANGUAGES: "groupLanguages",
	FRONTEND: "groupFrontend",
	BACKEND: "groupBackend",
	DATA: "groupData",
	INFRA: "groupInfra",
} as const

export type TechGroup = (typeof TechGroup)[keyof typeof TechGroup]

/** Render order of the groups on the page. */
export const TECH_GROUP_ORDER: TechGroup[] = [
	TechGroup.LANGUAGES,
	TechGroup.FRONTEND,
	TechGroup.BACKEND,
	TechGroup.DATA,
	TechGroup.INFRA,
]

interface Technologies {
	id: number
	name: string
	icon: string
	group: TechGroup
}

const TECHNOLOGIES_ASSETS_PATH = (lang: string): string => {
	return `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${lang}/${lang}-original.svg`
}

export const technologies: Technologies[] = [
	{
		id: 0,
		name: "C++",
		icon: TECHNOLOGIES_ASSETS_PATH("cplusplus"),
		group: TechGroup.LANGUAGES,
	},
	{
		id: 3,
		name: "Typescript",
		icon: TECHNOLOGIES_ASSETS_PATH("typescript"),
		group: TechGroup.LANGUAGES,
	},
	{
		id: 423,
		name: "Assembly x86",
		icon: "https://assets.exercism.org/tracks/x86-64-assembly.svg",
		group: TechGroup.LANGUAGES,
	},
	{
		id: 4,
		name: "GoLang",
		icon: TECHNOLOGIES_ASSETS_PATH("go"),
		group: TechGroup.LANGUAGES,
	},
	{
		id: 5,
		name: "Javascript",
		icon: TECHNOLOGIES_ASSETS_PATH("javascript"),
		group: TechGroup.LANGUAGES,
	},
	{
		id: 542,
		name: "Lua",
		icon: TECHNOLOGIES_ASSETS_PATH("lua"),
		group: TechGroup.LANGUAGES,
	},
	{
		id: 543,
		name: "Python",
		icon: TECHNOLOGIES_ASSETS_PATH("python"),
		group: TechGroup.LANGUAGES,
	},
	{
		id: 120,
		name: "C#",
		icon: TECHNOLOGIES_ASSETS_PATH("csharp"),
		group: TechGroup.LANGUAGES,
	},
	{
		id: 6,
		name: "React",
		icon: TECHNOLOGIES_ASSETS_PATH("react"),
		group: TechGroup.FRONTEND,
	},
	{
		id: 7,
		name: "NextJS",
		icon: TECHNOLOGIES_ASSETS_PATH("nextjs"),
		group: TechGroup.FRONTEND,
	},
	{
		id: 25,
		name: "Remix",
		icon: "https://avatars.githubusercontent.com/u/64235328?s=200&v=4",
		group: TechGroup.FRONTEND,
	},
	{
		id: 52,
		name: "VueJS",
		icon: TECHNOLOGIES_ASSETS_PATH("vuejs"),
		group: TechGroup.FRONTEND,
	},
	{
		id: 911,
		name: "ASP.NET",
		icon: TECHNOLOGIES_ASSETS_PATH("dotnetcore"),
		group: TechGroup.BACKEND,
	},
	{
		id: 914,
		name: "TISS",
		icon: TECHNOLOGIES_ASSETS_PATH("xml"),
		group: TechGroup.BACKEND,
	},
	{
		id: 912,
		name: ".NET",
		icon: TECHNOLOGIES_ASSETS_PATH("dotnetcore"),
		group: TechGroup.FRONTEND,
	},
	{
		id: 8,
		name: "NodeJS",
		icon: TECHNOLOGIES_ASSETS_PATH("nodejs"),
		group: TechGroup.BACKEND,
	},
	{
		id: 910,
		name: "NestJS",
		icon: TECHNOLOGIES_ASSETS_PATH("nestjs"),
		group: TechGroup.BACKEND,
	},
	{
		id: 9,
		name: "Fastify",
		icon: Fastify,
		group: TechGroup.BACKEND,
	},
	{
		id: 904,
		name: "FastAPI",
		icon: TECHNOLOGIES_ASSETS_PATH("fastapi"),
		group: TechGroup.BACKEND,
	},
	{
		id: 122,
		name: "Prisma",
		icon: TECHNOLOGIES_ASSETS_PATH("prisma"),
		group: TechGroup.DATA,
	},
	{
		id: 913,
		name: "Entity Framework",
		icon: TECHNOLOGIES_ASSETS_PATH("dotnetcore"),
		group: TechGroup.DATA,
	},
	{
		id: 1054,
		name: "PostgreSQL",
		icon: TECHNOLOGIES_ASSETS_PATH("postgresql"),
		group: TechGroup.DATA,
	},
	{
		id: 105,
		name: "SQLite",
		icon: TECHNOLOGIES_ASSETS_PATH("sqlite"),
		group: TechGroup.DATA,
	},
	{
		id: 104,
		name: "MySQL",
		icon: TECHNOLOGIES_ASSETS_PATH("mysql"),
		group: TechGroup.DATA,
	},
	{
		id: 102,
		name: "DynamoDB",
		icon: TECHNOLOGIES_ASSETS_PATH("dynamodb"),
		group: TechGroup.DATA,
	},
	{
		id: 10,
		name: "AWS",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
		group: TechGroup.INFRA,
	},
	{
		id: 154,
		name: "Cloudflare",
		icon: TECHNOLOGIES_ASSETS_PATH("cloudflare"),
		group: TechGroup.INFRA,
	},
	{
		id: 12,
		name: "Docker",
		icon: TECHNOLOGIES_ASSETS_PATH("docker"),
		group: TechGroup.INFRA,
	},
	{
		id: 200,
		name: "Azure",
		icon: TECHNOLOGIES_ASSETS_PATH("azure"),
		group: TechGroup.INFRA,
	},
]
