import { Navbar } from "@/components/Navbar"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import { Hero } from "@/components/Hero"
import { Process } from "@/components/Process"
import { Menu } from "@/components/Menu"
import { GetApp } from "../components/GetApp"
import { Testimonial } from "../components/Testimonial"
import { Newsletter } from "../components/Newsletter"
import { Footer } from "../components/Footer"

export const Home = () => {
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
        setShowButton(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToHero = () => {
        const hero = document.getElementById("hero");
        if (hero) {
        hero.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div>
            {/* Navbar */}
            <Navbar />
            <Hero />
            <Process />
            <Menu />
            <GetApp />
            <Testimonial />
            <Newsletter />
            <Footer />
        
            {/* Floating Back-to-Top Button */}
            {showButton && (
                <button
                onClick={scrollToHero}
                className={cn(
                    "fixed bottom-6 right-6 bg-orange-500 text-white rounded-full",
                    "p-3 shadow-lg hover:bg-primary/80 transition-all duration-300")}
                aria-label="Back to top"
                >
                <ArrowUp size={20} />
                </button>
            )}
        </div>
    )
}