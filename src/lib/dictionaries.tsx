import React from "react";

export const dictionary = {
    pt: {
        header: {
            brand: (
                <>
                    Thiago <span className="accent-gradient-text">Martins</span>
                </>
            ),
            items: [
                { name: "Sobre", href: "#sobre" },
                { name: "Stack", href: "#stack" },
                { name: "Experiências", href: "#experiencia" },
                { name: "Contato", href: "#contato" },
            ],
        },
        hero: {
            greeting: "Olá, eu sou",
            role: "Desenvolvedor Full-Stack focado em transformar desafios de negócio em software eficiente. Unindo a robustez do C# (.NET) com a agilidade do Vue.js.",
            badge: "Disponível para novas oportunidades",
            codeProfile: {
                roleLabel: "atuacao",
                roleValue: "Full-Stack Dev",
                focusLabel: "foco",
                focusValue: "Soluções Eficientes",
            },
        },
        about: {
            title: "Sobre",
            me: "Mim",
            description1: (
                <>
                    Atuo como{" "}
                    <strong className="text-gray-100">Desenvolvedor de Software</strong>
                    , com foco em backend e construção de soluções organizadas, eficientes e escaláveis.
                    Trabalho no desenvolvimento de sistemas, automações e aplicações web que resolvem problemas reais,
                    sempre com atenção à lógica, desempenho e qualidade do código.
                </>
            ),
            description2: (
                <>
                    Minha trajetória em tecnologia começou com o desenvolvimento de scripts e sistemas para jogos,
                    experiência que contribuiu para uma base sólida em lógica de programação e resolução de problemas.
                    Atualmente, concentro minha atuação no desenvolvimento de aplicações utilizando{" "}
                    <strong className="text-gray-100">C#, .NET, SQL Server e Vue.js</strong>,
                    além de possuir experiência com{" "}
                    <strong className="text-gray-100">Java, Spring Boot e desenvolvimento de APIs REST</strong>.
                </>
            ),
            description3: (
                <>
                    Tenho experiência com{" "}
                    <strong className="text-gray-100">React, Next.js, Docker e ambientes Linux</strong>,
                    além de vivência em suporte e infraestrutura de TI. Essa combinação contribui para uma
                    visão mais ampla do desenvolvimento de software, considerando aspectos como{" "}
                    <span className="text-blue-500 font-semibold">organização, manutenção, segurança e desempenho</span>{" "}
                    desde a arquitetura das aplicações.
                </>
            ),
            stackTitle: "Minha Stack",
            stackBackend: "Back-end",
            stackFrontend: "Front-end",
            stackData: "Dados & DevOps",
        },
        projects: {
            title: "Meus",
            subtitle: "Projetos",
            description:
                "Soluções reais desenvolvidas com foco em arquitetura, performance e experiência do usuário.",
            items: [
                {
                    title: "Kryon System",
                    description:
                        "Este projeto é uma landing page moderna, desenvolvida para apresentar soluções tecnológicas de alto nível com uma experiência visual imersiva. (ainda em desenvolvimento)",
                    tags: [
                        "Next.js 16",
                        "React 19",
                        "TypeScript",
                        "CSS",
                        "SVGs inline otimizados",
                    ],
                    image: "/projects/Kryon-System.png",
                    demo: "https://kryonsystem.com.br/",
                },
                {
                    title: "Controle total do seu estoque",
                    description:
                        "Sistema para controle de vendas, produção e estoque, mantendo os dados físicos e digitais sincronizados para pequenos e médios negócios.",
                    tags: [
                        "Java",
                        "Spring Boot",
                        "JWT",
                        "JPA & PostgreSQL",
                        "Tailwind",
                        "Next.js",
                        "Axios",
                    ],
                    image: "/projects/SistemaGestao.png",
                    github: undefined,
                    demo: "https://sistemagestao.kryonsystem.com.br/login",
                },
            ],
        },
        experience: {
            title: "Experiência",
            titleAccent: "Profissional",
            description:
                "Uma visão cronológica da minha jornada profissional, principais responsabilidades e conquistas técnicas.",
            hint: "Clique em um card lateral ou use as setas",
            hintMobile: "Toque no card em destaque para ver os detalhes",
            seeAll: "Ver todas as {n} atividades",
            previous: "Experiência anterior",
            next: "Próxima experiência",
            close: "Minimizar experiência",
            details: "Detalhes da experiência",
            carousel: "Carrossel de experiências profissionais",
            depth: "Variação de profundidade",
            depthOption: "Variação {n}",
            items: [
                {
                    company: "FUJB (Fundação Universitária José Bonifácio)",
                    role: "Estagiário em Desenvolvimento de Software",
                    period: "04/2026 - atual",
                    description: [
                        "Desenvolvimento e manutenção de sistemas internos utilizando C#, .NET e SQL Server.",
                        "Desenvolvimento de interfaces utilizando Vue.js.",
                        "Implementação de funcionalidades voltadas para automação de processos internos.",
                        "Desenvolvimento de um sistema de gestão para o Setor de Informática (SIF).",
                        "Atendimento e suporte técnico Nível 1 aos usuários internos.",
                        "Levantamento e análise de requisitos junto à equipe de informática.",
                    ],
                    techs: ["C#", ".NET", "SQL Server", "Vue.js"],
                },
                {
                    company: "ADDAF",
                    role: "Estagiário em Desenvolvimento de Software",
                    period: "2025 - 2026",
                    description: [
                        "Desenvolvi e mantive APIs REST em Java com Spring Boot, resultando em maior organização e confiabilidade no processamento de dados internos.",
                        "Implementei integrações com bancos de dados MySQL e Oracle, garantindo consistência das informações e melhor desempenho das aplicações.",
                        "Atuei na containerização de aplicações com Docker, reduzindo problemas de inconsistência entre ambientes de desenvolvimento e produção.",
                        "Participei do desenvolvimento de microsserviços, contribuindo para melhor escalabilidade e estabilidade dos sistemas.",
                        "Colaborei com o frontend em React e Next.js, facilitando a integração front-end/back-end e melhorando a experiência do usuário.",
                        "Auxiliei na identificação e correção de bugs, apoiando a evolução contínua das aplicações internas.",
                    ],
                    techs: ["Java", "Spring Boot", "MySQL", "Oracle", "Docker", "React", "Next.js"],
                },
                {
                    company: "CFX / FiveM",
                    role: "Desenvolvedor de Sistemas para Jogos",
                    period: "2024 - 2025",
                    description: [
                        "Desenvolvi scripts e sistemas personalizados utilizando Lua, JavaScript e Node.js, atendendo a requisitos específicos de servidores de jogos.",
                        "Implementei integrações com banco de dados via HeidiSQL, garantindo organização e persistência das informações.",
                        "Atuei na manutenção e evolução de sistemas, assegurando estabilidade e bom desempenho em ambientes com múltiplos usuários simultâneos.",
                        "Resolvi problemas técnicos e lógicos complexos, fortalecendo minha capacidade de análise e resolução de problemas.",
                    ],
                    techs: ["Lua", "JavaScript", "Node.js", "HeidiSQL"],
                },
                {
                    company: "Top Rio Turismo",
                    role: "Jovem Aprendiz de TI",
                    period: "2023 - 2024",
                    description: [
                        "Atuação como Jovem Aprendiz na área de Suporte de TI, com responsabilidades no suporte técnico e na manutenção de hardware e software.",
                        "Realização de diagnóstico e reparo de equipamentos, instalação e configuração de softwares, além da aplicação de medidas de segurança.",
                        "Apoio na administração de redes locais, assegurando conectividade e desempenho, bem como na organização e gestão da infraestrutura de TI.",
                    ],
                    techs: ["Suporte Técnico", "Hardware & Software", "Redes", "Segurança", "Infraestrutura"],
                },
            ],
        },
        footer: {
            title: "Vamos",
            subtitle: "conversar?",
            text: "",
            copy: "Desenvolvido com Next.js 16 & Tailwind CSS.",
        },
    },
    en: {
        header: {
            brand: (
                <>
                    Thiago <span className="accent-gradient-text">Martins</span>
                </>
            ),
            items: [
                { name: "About", href: "#sobre" },
                { name: "Stack", href: "#stack" },
                { name: "Experience", href: "#experiencia" },
                { name: "Contact", href: "#contato" },
            ],
        },
        hero: {
            greeting: "Hello, I am",
            role: "Full-Stack Developer focused on transforming business challenges into efficient software. Combining the robustness of C# (.NET) with the agility of Vue.js.",
            badge: "Available for new opportunities",
            codeProfile: {
                roleLabel: "role",
                roleValue: "Full-Stack Dev",
                focusLabel: "focus",
                focusValue: "Efficient Solutions",
            },
        },
        about: {
            title: "About",
            me: "Me",
            description1: (
                <>
                    I work as a{" "}
                    <strong className="text-gray-100">Software Developer</strong>
                    , focusing on backend and building organized, efficient, and scalable solutions.
                    I work on developing systems, automations, and web applications that solve real problems,
                    always paying attention to logic, performance, and code quality.
                </>
            ),
            description2: (
                <>
                    My trajectory in technology began with developing scripts and systems for games,
                    an experience that contributed to a solid foundation in programming logic and problem-solving.
                    Currently, I focus my work on developing applications using{" "}
                    <strong className="text-gray-100">C#, .NET, SQL Server, and Vue.js</strong>,
                    in addition to having experience with{" "}
                    <strong className="text-gray-100">Java, Spring Boot, and REST API development</strong>.
                </>
            ),
            description3: (
                <>
                    I have experience with{" "}
                    <strong className="text-gray-100">React, Next.js, Docker, and Linux environments</strong>,
                    as well as a background in IT support and infrastructure. This combination contributes to a
                    broader view of software development, considering aspects such as{" "}
                    <span className="text-blue-500 font-semibold">organization, maintenance, security, and performance</span>{" "}
                    right from the application architecture.
                </>
            ),
            stackTitle: "My Stack",
            stackBackend: "Back-end",
            stackFrontend: "Front-end",
            stackData: "Data & DevOps",
        },
        projects: {
            title: "My",
            subtitle: "Projects",
            description:
                "Real solutions developed with a focus on architecture, performance, and user experience.",
            items: [
                {
                    title: "Kryon System",
                    description:
                        "This project is a modern landing page, built to present high-level technology solutions with an immersive visual experience. (still in development)",
                    tags: [
                        "Next.js 16",
                        "React 19",
                        "TypeScript",
                        "CSS",
                        "Optimized inline SVGs",
                    ],
                    image: "/projects/Kryon-System.png",
                    demo: "https://kryonsystem.com.br/",
                },
                {
                    title: "Total control of your inventory",
                    description:
                        "A system for managing sales, production, and inventory, keeping physical and digital data in sync for small and medium-sized businesses.",
                    tags: [
                        "Java",
                        "Spring Boot",
                        "JWT",
                        "JPA & PostgreSQL",
                        "Tailwind",
                        "Next.js",
                        "Axios",
                    ],
                    image: "/projects/SistemaGestao.png",
                    github: undefined,
                    demo: "https://sistemagestao.kryonsystem.com.br/login",
                },
            ],
        },
        experience: {
            title: "Professional",
            titleAccent: "Experience",
            description:
                "A chronological view of my professional journey, main responsibilities, and technical achievements.",
            hint: "Click a side card or use the arrows",
            hintMobile: "Tap the focused card to see the details",
            seeAll: "See all {n} activities",
            previous: "Previous experience",
            next: "Next experience",
            close: "Minimize experience",
            details: "Experience details",
            carousel: "Professional experience carousel",
            depth: "Depth variation",
            depthOption: "Variation {n}",
            items: [
                {
                    company: "FUJB (Fundação Universitária José Bonifácio)",
                    role: "Software Development Intern",
                    period: "04/2026 - present",
                    description: [
                        "Development and maintenance of internal systems using C#, .NET, and SQL Server.",
                        "Interface development using Vue.js.",
                        "Implementation of features aimed at automating internal processes.",
                        "Development of a management system for the IT Department (SIF).",
                        "Level 1 technical support for internal users.",
                        "Requirements gathering and analysis with the IT team.",
                    ],
                    techs: ["C#", ".NET", "SQL Server", "Vue.js"],
                },
                {
                    company: "ADDAF",
                    role: "Software Development Intern",
                    period: "2025 - 2026",
                    description: [
                        "Developed and maintained REST APIs in Java with Spring Boot, resulting in greater organization and reliability in internal data processing.",
                        "Implemented integrations with MySQL and Oracle databases, ensuring information consistency and better application performance.",
                        "Worked on application containerization with Docker, reducing inconsistency issues between development and production environments.",
                        "Participated in microservices development, contributing to better system scalability and stability.",
                        "Collaborated with the frontend in React and Next.js, facilitating front-end/back-end integration and improving the user experience.",
                        "Helped identify and fix bugs, supporting the continuous evolution of internal applications.",
                    ],
                    techs: ["Java", "Spring Boot", "MySQL", "Oracle", "Docker", "React", "Next.js"],
                },
                {
                    company: "CFX / FiveM",
                    role: "Game Systems Developer",
                    period: "2024 - 2025",
                    description: [
                        "Developed custom scripts and systems using Lua, JavaScript, and Node.js, meeting specific requirements of game servers.",
                        "Implemented database integrations via HeidiSQL, ensuring organization and persistence of information.",
                        "Worked on system maintenance and evolution, ensuring stability and good performance in environments with multiple simultaneous users.",
                        "Solved complex technical and logical problems, strengthening my analysis and problem-solving skills.",
                    ],
                    techs: ["Lua", "JavaScript", "Node.js", "HeidiSQL"],
                },
                {
                    company: "Top Rio Turismo",
                    role: "IT Young Apprentice",
                    period: "2023 - 2024",
                    description: [
                        "Worked as a Young Apprentice in IT Support, with responsibilities in technical support and hardware and software maintenance.",
                        "Diagnosed and repaired equipment, installed and configured software, and applied security measures.",
                        "Supported local network administration, ensuring connectivity and performance, as well as organizing and managing the IT infrastructure.",
                    ],
                    techs: ["Technical Support", "Hardware & Software", "Networks", "Security", "Infrastructure"],
                },
            ],
        },
        footer: {
            title: "Let's",
            subtitle: "talk?",
            text: "",
            copy: "Developed with Next.js 16 & Tailwind CSS.",
        },
    },
};
