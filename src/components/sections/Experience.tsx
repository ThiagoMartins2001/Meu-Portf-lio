"use client";

import { motion } from "framer-motion";
import { Calendar, CheckCircle2 } from "lucide-react";

export function Experience() {
    const experiences = [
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
                "Levantamento e análise de requisitos junto à equipe de informática."
            ],
            techs: ["C#", ".NET", "SQL Server", "Vue.js"]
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
                "Auxiliei na identificação e correção de bugs, apoiando a evolução contínua das aplicações internas."
            ],
            techs: ["Java", "Spring Boot", "MySQL", "Oracle", "Docker", "React", "Next.js"]
        },
        {
            company: "CFX / FiveM",
            role: "Desenvolvedor de Sistemas para Jogos",
            period: "2024 - 2025",
            description: [
                "Desenvolvi scripts e sistemas personalizados utilizando Lua, JavaScript e Node.js, atendendo a requisitos específicos de servidores de jogos.",
                "Implementei integrações com banco de dados via HeidiSQL, garantindo organização e persistência das informações.",
                "Atuei na manutenção e evolução de sistemas, assegurando estabilidade e bom desempenho em ambientes com múltiplos usuários simultâneos.",
                "Resolvi problemas técnicos e lógicos complexos, fortalecendo minha capacidade de análise e resolução de problemas."
            ],
            techs: ["Lua", "JavaScript", "Node.js", "HeidiSQL"]
        },
        {
            company: "Top Rio Turismo",
            role: "Jovem Aprendiz de TI",
            period: "2023 - 2024",
            description: [
                "Atuação como Jovem Aprendiz na área de Suporte de TI, com responsabilidades no suporte técnico e na manutenção de hardware e software.",
                "Realização de diagnóstico e reparo de equipamentos, instalação e configuração de softwares, além da aplicação de medidas de segurança.",
                "Apoio na administração de redes locais, assegurando conectividade e desempenho, bem como na organização e gestão da infraestrutura de TI."
            ],
            techs: ["Suporte Técnico", "Hardware & Software", "Redes", "Segurança", "Infraestrutura"]
        }
    ];

    return (
        <section id="experiencia" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-5 lg:px-6 scroll-mt-20 relative z-10 overflow-x-hidden">
            <div className="container mx-auto max-w-5xl">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10 sm:mb-12 lg:mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
                        Experiência Profissional
                    </h2>
                    <p className="text-gray-400 text-base sm:text-lg max-w-2xl leading-relaxed">
                        Uma visão cronológica da minha jornada profissional, principais responsabilidades e conquistas técnicas.
                    </p>
                </motion.div>

                <div className="relative border-l border-white/10 ml-2 sm:ml-3 lg:ml-6 space-y-8 sm:space-y-10 lg:space-y-12">
                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative pl-5 sm:pl-8 lg:pl-12 min-w-0"
                        >
                            {/* Dot on timeline */}
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 gap-2">
                                <div className="min-w-0">
                                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 break-words">{exp.role}</h3>
                                    <span className="text-blue-400 font-medium text-sm sm:text-base break-words">{exp.company}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-500 font-mono text-xs sm:text-sm bg-white/5 px-3 py-1 rounded-full w-fit shrink-0">
                                    <Calendar size={14} />
                                    {exp.period}
                                </div>
                            </div>

                            <div className="bg-[#111] border border-white/5 rounded-2xl p-4 sm:p-6 lg:p-8 hover:border-white/10 transition-colors">
                                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                                    {exp.description.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-sm sm:text-base text-gray-300 leading-relaxed">
                                            <CheckCircle2 size={18} className="text-blue-500/50 mt-1 flex-shrink-0" />
                                            <span className="min-w-0 break-words">{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-2">
                                    {exp.techs.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 text-xs font-medium text-gray-400 bg-white/5 rounded-full border border-white/5 hover:text-white hover:border-white/10 transition-colors"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
