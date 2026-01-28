import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Stack } from "@/components/sections/Stack";
import { Experience } from "@/components/sections/Experience";

export default function Home() {
    return (
        <main className="flex flex-col min-h-screen">
            <Hero />
            <About />
            <Stack />
            <Experience />
            <Projects />
        </main>
    );
}
