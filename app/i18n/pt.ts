export const pt = {
	homeMetadataTitle: "Portfólio",
	technologies: "Tecnologias",
	success: "Sucesso",
	successCopy: "E-mail copiado com sucesso!",
	homeMetadataDescription: "Site Portfólio de desenvolvedor",
	role: "Engenheiro de Software",
	history: `Sou desenvolvedor com experiência em <b>C++/C#</b> para criação de softwares. No front-end, trabalho com <b>ReactJS, NextJS, Remix, ElectronJS e Vue,</b> focando em interfaces simples, funcionais e centradas na experiência do usuário. No back-end, utilizo <b>Fastify, ExpressJS, NodeJS, .NET, ASP.NET, PostgreSQL, MySQL e NoSQL</b> para construir APIs e sistemas eficientes. Também atuo no desenvolvimento mobile com React Native e Flutter, priorizando soluções práticas e acessíveis. Tenho experiência com <b>Docker, AWS, Firebase e Cloudflare,</b> sempre escolhendo as ferramentas mais adequadas para cada projeto e para cada empresa.`,
	iAm: "Me chamo",
	"software-engineer": "Engenheiro de Software",
	"fullstack-developer": "Desenvolvedor Fullstack",
	"mid-fullstack-developer": "Desenvolvedor Fullstack Pleno",
	about: "Sobre",
	name: "Thiago",
	contactMe: "Contato",
	projects: "Trabalhos",
	professionalExperience: "Experiência profissional",
	whoseLogo: "Logo - ",
	sourceCode: "Código fonte",
	site: "Site",
	now: "o momento",
	changeTheme: "Trocar tema",
	changeLanguage: "Trocar idioma",
	padlock: "Cadeado",
	"project-gargantua-work":
		"Sou o desenvolvedor principal de uma plataforma de gestão hospitalar, responsável pela entrega de funcionalidades desde o desenho técnico até o suporte em produção. Construí pipelines de processamento assíncrono com BullMQ, Redis e workers em background para lidar com cargas de dados de saúde em alto volume, e implementei a integração com os padrões brasileiros de interoperabilidade em saúde TISS e TUSS via SOAP, cobrindo o fluxo de faturamento de contas e o tratamento de glosas com as operadoras. Junto com o tech lead, analiso e otimizo queries e endpoints lentos no nível de banco de dados, reviso pull requests e gerencio o fluxo do Kanban para destravar gargalos e manter a entrega previsível. Também introduzi cobertura de testes end-to-end com Playwright, o que reduziu regressões em fluxos clínicos críticos.",
	"project-metropole-work":
		"Desenvolvi e mantive interfaces de frontend, serviços de backend e scripts de game server sobre um framework empresarial proprietário e de código fechado. Diagnostiquei crashes de produção não documentados por meio de engenharia reversa e análise de memória com IDA Pro e WinDbg, restaurando a estabilidade sem qualquer acesso ao código-fonte do fornecedor, e entreguei hotfixes emergenciais durante incidentes ao vivo que afetavam uma base de usuários ativa. Contribuí na análise técnica e na concepção de novas funcionalidades e revisei pull requests do time.",
	"project-bood":
		"Fui responsável pelo desenvolvimento do bood PDV, um produto de ponto de venda para gestão de comandas e financeiro usado por clientes comerciais. Construí interfaces dinâmicas e responsivas em React, Next.js e React Native para web e mobile, e projetei e publiquei microsserviços serverless na AWS usando Lambda, S3, DynamoDB, Cognito, Amplify e CloudWatch. No backend atuei em dois runtimes, construindo serviços em produção com Java e Spring Boot ao lado da stack Node.js, e escrevi rotinas agendadas de web scraping em Python que também rodavam em produção. Ensinei desenvolvedores estagiários e auxiliei o tech lead no acompanhamento de pull requests e code reviews.",
	"project-gfchaos":
		"Apliquei engenharia reversa em C++ e Assembly x86 sobre o cliente e o servidor de um MMORPG de código fechado, entregando conteúdo novo sem acesso ao código-fonte original. Implementei uma classe jogável inteiramente nova e um novo item de jogo analisando e patcheando os binários e estendendo estruturas nativas, e reconstruí partes da interface do cliente para expor esse conteúdo aos jogadores. Mantive as interfaces web que atendiam cerca de 100 jogadores simultâneos por dia, depurei problemas complexos de baixo nível e otimizei o desempenho do servidor por meio de análise binária e de memória. Também mantive a infraestrutura da comunidade no Discord, com cerca de 1.000 membros, e revisei a localização em inglês e francês do conteúdo do jogo.",
	"project-redepet":
		"Participei do desenvolvimento do RedePet, uma plataforma de rastreio de pets em tempo real por QR Code. Quando alguém escaneia o QR Code da coleira, o celular do dono apita na hora e mostra quem escaneou, com a localização precisa.",
	"project-metropole": "Sistema de garagem para GTA Online",
	"project-ans":
		"Uma aplicação de processamento de dados projetado para lidar e analisar dados da ANS.",
	privateSourceCode: "O código fonte desse projeto é privado",
	skills: "Habilidades",
	"project-chaosify-editor": `
Editor de mapas de jogo que gera mapas a partir de arquivos de FSM e colisões via arquivos SMP para o jogo GFChaos.
<br/>
<br/>
RECURSOS:
<br/>
- Manipulação de objetos em um mapa;
<br/>
- Manipulação de heightmap;
<br/>
- Manipulação de texturas;
<br/>
- Manipulação de colisões.
`,
	"project-chaosify": `DLL que Impede que o usuário manipule a memória do jogo GFChaos, bloqueando programas como IDA, OLLYDBG, CheatEngine, etc., para que não sejam executados simultaneamente ao jogo. Para evitar que o jogador trapaceie em filas ranqueadas para obter a classificação mais alta, foi aplicada a técnica de mutex. Portanto, o jogador não pode abrir o launcher/executável mais de uma vez. Se tentar abrir, ele fechará e o jogo continuará normalmente. Atividades maliciosas são detectadas e enviadas para um chat de servidor de Staff via webhooks.
<br/>
Acompanha também com a biblioteca do Discord RPC para sinalizar aos seus amigos do Discord o jogo que você está jogando, nome do seu personagem, nível, classe e o mapa que você está.
<br/>
Em seu código original de GFChaos, não é possível manipulação gráfica de névoa. Foi adicionado também uma tecla que ao ser pressionada, a névoa desaparecerá; deixando assim o mapa limpo.
`,
	"project-bood-pdv": `
  Software desenvolvido para atender as necessidades dos restaurantes para gestão financeira e pedidos.
`,
	"project-nes": `
	Os emuladores de NES utilizam CPU6502, o qual é utilizado em diversos consoles retrôs. Como, por exemplo, Nintendo Game Boy, Atari 2600, Atari 7800, Commodore 64, Apple II e BBC Micro. Para interpretação de jogos de NES, foi utilizado compilador Just-In-Time (JIT) com uma tabela escrita a mão das instruções Assembly que são utilizadas nesse modelo de CPU.
`,

	present: "agora",
	copyFailed: "Não foi possível copiar. Use:",
	privateLabel: "Privado",
	sectionIntro: "Início",
	helloBadge: "Olá, eu sou o Thiago",
	connectWith: "Fale comigo",
	readMore: "Ver mais",
	readLess: "Ver menos",
	previous: "Anterior",
	next: "Próximo",
	getInTouch: "Entrar em contato",
	navExperience: "Experiência",
	pageMap: "Mapa da página",

	heroHeadline: "Do pixel ao opcode.",
	tagline:
		"Construo produtos web em produção e desço até o assembly quando o bug mora abaixo da camada de aplicação.",
	portraitCaption: "Thiago, engenheiro de software",

	fieldCurrent: "Hoje",
	fieldRole: "Função",
	fieldSince: "Desde",
	fieldFocus: "Foco",
	focusValue: "Produto · Sistemas · Baixo nível",

	viewWork: "Ver trabalhos",
	copyEmail: "Copiar e-mail",
	current: "Atual",

	durationYear: "ano",
	durationYears: "anos",
	durationMonth: "mês",
	durationMonths: "meses",

	unitCompanies: "empresas",
	unitTools: "ferramentas",
	unitProjects: "projetos",

	groupLanguages: "Linguagens",
	groupFrontend: "Front-end",
	groupBackend: "Back-end",
	groupData: "Dados",
	groupInfra: "Infra & cloud",

	contactTitle: "Vamos construir algo",
	contactBody:
		"Aberto a conversas sobre produto, sistemas e os problemas que ninguém quer depurar.",
	builtWith: "Feito com Remix e Tailwind CSS",
} as const
