import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Stack } from "@/components/sections/Stack";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";

import { SectionReveal } from "@/components/ui/SectionReveal";

export default function Home() {
    return (
        <main className="flex flex-col min-h-screen">
            <Hero />

            <SectionReveal>
                <About />
            </SectionReveal>

            <SectionReveal>
                <Stack />
            </SectionReveal>

            <SectionReveal preserve3d>
                <Experience />
            </SectionReveal>

            <SectionReveal>
                <Projects />
            </SectionReveal>
        </main>
    );
}
