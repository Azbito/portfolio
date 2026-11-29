export const en = {
	homeMetadataTitle: "Portfolio",
	technologies: "Technologies",
	success: "Success",
	successCopy: "Email copied successfully!",
	homeMetadataDescription: "Developer Portfolio Website",
	role: "Software Engineer",
	changeTheme: "Change theme",
	changeLanguage: "Change language",
	history: `I am a developer with experience in <b>C++/C#</b> for software development. On the front-end, I work with <b>ReactJS, NextJS, Remix, ElectronJS and Vue,</b> focusing on simple, functional interfaces centered on user experience. On the back-end, I use <b>Fastify, ExpressJS, NodeJS, .NET, ASP.NET, PostgreSQL, MySQL and NoSQL</b> to build efficient APIs and systems. I also work in mobile development with React Native and Flutter, prioritizing practical and accessible solutions. I have experience with <b>Docker, AWS, Firebase and Cloudflare,</b> always choosing the most suitable tools for each project and each company.`,
	iAm: "My name is",
	"software-engineer": "Software Engineer",
	"fullstack-developer": "Fullstack Developer",
	"mid-fullstack-developer": "Mid-level Fullstack Developer",

	about: "About",
	name: "Thiago",
	contactMe: "Contact",
	projects: "Projects",
	professionalExperience: "Professional Experience",
	whoseLogo: "Logo - ",
	sourceCode: "Source Code",
	site: "Website",
	now: "the moment",
	padlock: "Padlock",
	"project-gargantua-work":
		"I am the primary developer of a hospital management platform, owning feature delivery from technical design through production support. I built asynchronous processing pipelines with BullMQ, Redis and background workers to handle high-volume healthcare data jobs, and implemented integration with the Brazilian healthcare interoperability standards TISS and TUSS over SOAP, covering the claims billing flow and denial (glosa) handling with insurers. Together with the tech lead I analyze and optimize slow queries and endpoints at the database level, and I review pull requests and manage the Kanban flow to clear bottlenecks and keep delivery predictable. I also introduced end-to-end test coverage with Playwright, which reduced regressions across critical clinical workflows.",
	"project-metropole-work":
		"I developed and maintained frontend interfaces, backend services and game-server scripts on a proprietary, closed-source enterprise framework. I diagnosed undocumented production crashes through reverse engineering and memory analysis with IDA Pro and WinDbg, restoring stability without any access to vendor source code, and shipped emergency hotfixes during live incidents affecting an active user base. I contributed to technical analysis and feature design and reviewed pull requests across the team.",
	"project-bood":
		"I owned development of bood PDV, a point-of-sale product for order and financial management used by commercial clients. I built dynamic, responsive interfaces in React, Next.js and React Native for web and mobile, and designed and deployed serverless microservices on AWS using Lambda, S3, DynamoDB, Cognito, Amplify and CloudWatch. On the backend I worked across two runtimes, building production services in Java with Spring Boot alongside the Node.js stack, and I wrote scheduled web scraping routines in Python that also ran in production. I mentored intern developers and supported the tech lead in monitoring pull requests and code reviews.",
	"project-gfchaos":
		"I applied reverse engineering in C++ and x86 Assembly to a closed-source MMORPG client and server, shipping new content with no access to the original source code. I implemented an entirely new playable character class and a new in-game item by analyzing and patching the binaries and extending native structures, and rebuilt parts of the client interface to expose that content to players. I maintained the web interfaces serving roughly 100 concurrent daily players, debugged complex low-level issues and optimized server performance through binary and memory analysis. I also ran the Discord community infrastructure of about 1,000 members and reviewed the English and French localization of in-game content.",
	"project-redepet":
		"I took part in building RedePet, a real-time pet tracking platform built around QR codes. When someone scans the QR code on the collar, the owner's phone alerts instantly, showing who scanned it and their precise location.",
	"project-metropole": "Garage system for GTA Online",
	"project-ans":
		"A data processing application designed to handle and analyze ANS data.",
	privateSourceCode: "The source code for this project is private",
	skills: "Skills",
	"project-chaosify-editor": `
Game map editor that generates maps from FSM files and collisions via SMP files for the GFChaos game.
<br/>
<br/>
FEATURES:
<br/>
- Object manipulation on a map;
<br/>
- Heightmap manipulation;
<br/>
- Texture manipulation;
<br/>
- Collision manipulation.
`,
	"project-chaosify": `DLL that prevents the user from manipulating the GFChaos game memory, blocking programs like IDA, OLLYDBG, CheatEngine, etc., so they cannot run simultaneously with the game. To prevent the player from cheating in ranked queues to obtain the highest ranking, the mutex technique was applied. Therefore, the player cannot open the launcher/executable more than once. If they try to open it, it will close and the game will continue normally. Malicious activities are detected and sent to a Staff server chat via webhooks.
<br/>
It also comes with the Discord RPC library to signal to your Discord friends the game you're playing, your character name, level, class and the map you're on.
<br/>
In its original GFChaos code, graphic fog manipulation is not possible. A key was also added that when pressed, the fog will disappear; thus leaving the map clean.
`,
	"project-bood-pdv": `
Software developed to meet restaurant needs for financial and order management.
`,
	"project-nes": `
NES emulators use CPU6502, which is used in various retro consoles. Such as Nintendo Game Boy, Atari 2600, Atari 7800, Commodore 64, Apple II and BBC Micro. For NES game interpretation, a Just-In-Time (JIT) compiler was used with a hand-written table of Assembly instructions that are used in this CPU model.
`,

	present: "present",
	copyFailed: "Couldn't copy. Use:",
	privateLabel: "Private",
	sectionIntro: "Intro",
	helloBadge: "Hey, I am Thiago",
	connectWith: "Connect with me",
	readMore: "Read more",
	readLess: "Read less",
	previous: "Previous",
	next: "Next",
	getInTouch: "Get in touch",
	navExperience: "Experience",
	pageMap: "Page map",

	heroHeadline: "From pixel to opcode.",
	tagline:
		"I ship production web products, and go down to assembly when the bug lives below the application layer.",
	portraitCaption: "Thiago, software engineer",

	fieldCurrent: "Now",
	fieldRole: "Role",
	fieldSince: "Since",
	fieldFocus: "Focus",
	focusValue: "Product · Systems · Low level",

	viewWork: "See work",
	copyEmail: "Copy email",
	current: "Current",

	durationYear: "yr",
	durationYears: "yrs",
	durationMonth: "mo",
	durationMonths: "mos",

	unitCompanies: "companies",
	unitTools: "tools",
	unitProjects: "projects",

	groupLanguages: "Languages",
	groupFrontend: "Front-end",
	groupBackend: "Back-end",
	groupData: "Data",
	groupInfra: "Infra & cloud",

	contactTitle: "Let's build something",
	contactBody:
		"Open to conversations about product, systems, and the problems nobody wants to debug.",
	builtWith: "Built with Remix and Tailwind CSS",
} as const
