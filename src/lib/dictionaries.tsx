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
                { name: "Projetos", href: "#projetos" },
                { name: "Contato", href: "#contato" },
            ],
        },
        hero: {
            greeting: "Olá, eu sou",
            role: "Desenvolvedor Full-Stack focado em transformar desafios de negócio em software eficiente. Unindo a robustez do Java (Spring Boot) com a agilidade do React & Next.js.",
            btnProject: "Ver Projetos",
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
                    Sou desenvolvedor e estudante de Ciência da Computação.
                    Iniciei minha trajetória na área por meio do desenvolvimento
                    de scripts para jogos na plataforma CFX, quando passei a
                    enxergar a tecnologia não apenas como entretenimento, mas
                    como uma forma de criar soluções e gerar valor.
                </>
            ),
            description2: (
                <>
                    Atualmente, atuo com{" "}
                    <strong className="text-gray-100">
                        Java e Spring Boot
                    </strong>
                    , tecnologias pelas quais desenvolvi um forte interesse por
                    serem completas e permitirem atuação em diferentes tipos de
                    aplicações, como{" "}
                    <strong className="text-gray-100">
                        web, desktop e mobile
                    </strong>
                    . Escolhi{" "}
                    <strong className="text-gray-100">Java</strong> após
                    pesquisas de mercado, considerando demanda, remuneração e o
                    desafio de trabalhar com uma linguagem{" "}
                    <strong className="text-gray-100">fortemente tipada</strong>
                    , o que acabou se tornando um gosto pessoal.
                </>
            ),
            description3: (
                <>
                    Hoje, trabalho com desenvolvimento de aplicações web
                    utilizando{" "}
                    <strong className="text-gray-100">
                        Node.js, TypeScript, React, Next.js
                    </strong>
                    , além de{" "}
                    <strong className="text-gray-100">
                        Java com Spring Boot, MySQL e Docker
                    </strong>
                    , focando na criação de{" "}
                    <span className="text-blue-500 font-semibold">
                        APIs, microsserviços e sistemas escaláveis
                    </span>
                    . Nos últimos meses, tenho direcionado meus estudos para{" "}
                    <span className="text-blue-500 font-semibold">
                        arquitetura de software
                    </span>
                    , priorizando uma base sólida antes da implementação do
                    código.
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
                    title: "Lanchonete da Larica",
                    description:
                        "Plataforma digital de autoatendimento para fast-food. Focada em UX/UI moderna para agilizar o fluxo de pedidos.",
                    tags: ["JavaScript", "CSS", "HTML"],
                    image: "/projects/projeto-lanchonete.png",
                    github: "https://github.com/paulorag/lanchoneteLarica",
                    demo: "https://lanchonete-larica.vercel.app/",
                },
                {
                    title: "Sistema Full Stack Poliglota",
                    description:
                        "Arquitetura Monorepo desafiadora que integra ecossistemas distintos. Demonstra a comunicação eficiente entre serviços.",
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
                        "Solução corporativa para gestão de espaços. Implementa lógicas complexas de validação para evitar conflitos de horários.",
                    tags: ["TypeScript", "Regras de Negócio", "React", "Java"],
                    image: "/projects/roomScheduler.png",
                    github: "https://github.com/paulorag/roomScheduler",
                    demo: "https://room-scheduler-gold.vercel.app/",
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
                { name: "Projects", href: "#projetos" },
                { name: "Contact", href: "#contato" },
            ],
        },
        hero: {
            greeting: "Hello, I am",
            role: "Full-Stack Developer focused on transforming business challenges into efficient software. Combining the robustness of Java (Spring Boot) with the agility of React & Next.js.",
            btnProject: "See Projects",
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
                    I am a developer focused on transforming business challenges
                    into efficient software. My work combines the robustness of{" "}
                    <strong className="text-gray-100">Java</strong> with the
                    agility of the{" "}
                    <strong className="text-gray-100">JavaScript</strong>{" "}
                    ecosystem.
                </>
            ),
            description2: (
                <>
                    In my current professional experience, I specialize in
                    translating complex needs into{" "}
                    <span className="text-blue-500 font-semibold">
                        data solutions
                    </span>{" "}
                    and automated reports using{" "}
                    <span className="text-blue-500 font-semibold">
                        Oracle SQL
                    </span>
                    . I also bring a solid background in critical system support
                    (NOC), where I developed resilience and a focus on
                    stability.
                </>
            ),
            description3: (
                <>
                    Today, my goal is to work as a{" "}
                    <span className="text-blue-500 font-semibold">
                        Full-Stack
                    </span>{" "}
                    developer, uniting{" "}
                    <strong className="text-gray-100">Spring Boot</strong> on
                    the back-end and{" "}
                    <span className="text-blue-500 font-semibold">
                        Next.js/React
                    </span>{" "}
                    on the front-end. I value clean code,{" "}
                    <span className="text-blue-500 font-semibold">TDD</span>,
                    and agile methodologies to deliver real and continuous
                    value.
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
                    title: "Larica's Snack Bar",
                    description:
                        "Digital self-service platform for fast food. Focused on modern UX/UI to streamline the ordering flow.",
                    tags: ["JavaScript", "CSS", "HTML"],
                    image: "/projects/projeto-lanchonete.png",
                    github: "https://github.com/paulorag/lanchoneteLarica",
                    demo: "https://lanchonete-larica.vercel.app/",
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
