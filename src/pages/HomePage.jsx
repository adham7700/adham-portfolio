import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Timeline from "../sections/TimeLine";
import Contact from "../sections/Contact";

function HomePage() {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const targetId = location.hash.slice(1);
            const timer = setTimeout(() => {
                document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
            }, 80);
            return () => clearTimeout(timer);
        }
    }, [location.hash]);

    return (
        <>
            <Hero />
            <main>
                <About />
                <Skills />
                <Timeline />
                <Contact />
            </main>
        </>
    );
}

export default HomePage;
