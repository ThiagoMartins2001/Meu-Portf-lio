import React from "react";

export const dictionary = {
    pt: {
        header: {
            brand: (
                <>
                    Thiago <span className="text-blue-500">Martins</span>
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
            role: "Desenvolvedor Full-Stack focado em transformar desafios de negócio em software eficiente. Unindo a robustez do Java (Spring Boot) com a agilidade do React & Next.js.",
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
        footer: {
            title: "Vamos",
            subtitle: "conversar?",
            text: "",
            copy: "Desenvolvido com Next.js 15 & Tailwind CSS.",
        },
    },
    en: {
        header: {
            brand: (
                <>
                    Thiago <span className="text-blue-500">Martins</span>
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
            role: "Full-Stack Developer focused on transforming business challenges into efficient software. Combining the robustness of Java (Spring Boot) with the agility of React & Next.js.",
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
                        "Website developed to promote and offer freelance services.",
                    tags: [
                        "Framework: Next.js 16 (App Router & Turbopack)",
                        "UI Library: React 19",
                        "Language: TypeScript",
                        "Styling: CSS Modules",
                        "Icons: Optimized inline SVGs",
                    ],
                    image: "/projects/Kryon-System.png",
                    demo: "https://kryonsystem.com.br/",
                },
                {
                    title: "Polyglot Full Stack System",
                    description:
                        "Challenging Monorepo architecture integrating distinct ecosystems. Demonstrates efficient service communication.",
                    tags: [
                        "Monorepo",
                        "Java",
                        "Spring Boot",
                        "Node.js",
                        "Next.js",
                    ],
                    image: "/projects/polyglot-user-system.png",
                    github: "https://github.com/paulorag/polyglot-user-system",
                    demo: "https://polyglot-user-system.vercel.app/",
                },
                {
                    title: "Room Scheduler",
                    description:
                        "Corporate solution for space management. Implements complex validation logic to avoid schedule conflicts.",
                    tags: ["TypeScript", "Regras de Negócio", "React", "Java"],
                    image: "/projects/roomScheduler.png",
                    github: "https://github.com/paulorag/roomScheduler",
                    demo: "https://room-scheduler-gold.vercel.app/",
                },
            ],
        },
        footer: {
            title: "Let's",
            subtitle: "talk?",
            text: "",
            copy: "Developed with Next.js 15 & Tailwind CSS.",
        },
    },
};
