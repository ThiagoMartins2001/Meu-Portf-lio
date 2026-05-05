import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { LanguageProvider } from "@/context/LanguageContext";
import { ParticlesBackground } from "@/components/ui/ParticlesBackground";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: "Thiago Martins | Full-Stack Developer",
        template: "%s | Thiago Martins",
    },
    description:
        "Desenvolvedor Full-Stack. Transformando desafios de negócio em software eficiente.",
    keywords: [
        "Full-Stack Developer",
        "Thiago Martins",
        "Portfolio",
        "Software Engineer",
    ],
    authors: [{ name: "Thiago Martins" }],
    creator: "Thiago Martins",
    openGraph: {
        type: "website",
        locale: "pt_BR",
        url: "https://thiagomartins.com",
        title: "Thiago Martins | Full-Stack Developer",
        description:
            "Confira meu portfólio.",
        siteName: "Thiago Martins Portfolio",
    },
};

export const viewport: Viewport = {
    themeColor: "#0a0a0a",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR" className="scroll-smooth">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <LanguageProvider>
                    <ParticlesBackground />
                    <SmoothScroll>
                        <Header />
                        {children}
                        <Footer />
                    </SmoothScroll>
                </LanguageProvider>
            </body>
        </html>
    );
}
