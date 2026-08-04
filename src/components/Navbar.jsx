import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X, Download, Linkedin, Github } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={cn(
            "fixed w-full z-40 transition-all duration-300",
            isScrolled 
                ? "py-3 bg-background/90 backdrop-blur-md border-b border-border/80 shadow-xs" 
                : "py-5 bg-transparent"
        )}>
            <div className="container mx-auto max-w-6xl flex items-center justify-between px-4">
                {/* Logo */}
                <a className="text-lg font-bold text-foreground flex items-center gap-2 group tracking-tight" href="#hero">
                    <span className="w-8 h-8 rounded-lg bg-primary text-primary-foreground font-bold flex items-center justify-center text-sm shadow-sm">
                        SB
                    </span>
                    <span className="group-hover:text-primary transition-colors">
                        Shreya<span className="text-primary font-semibold ml-1">B M</span>
                    </span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center space-x-7">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
                        >
                            {item.name}
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden lg:flex items-center space-x-3">
                    <a
                        href="https://www.linkedin.com/in/shreya-bm-835538304"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-lg border border-border hover:bg-secondary/50"
                        title="LinkedIn Profile"
                    >
                        <Linkedin size={18} />
                    </a>
                    <a
                        href="/Shreya_B_M_Resume.pdf"
                        download="Shreya_B_M_Resume.pdf"
                        className="cosmic-button text-xs font-semibold px-4 py-2"
                    >
                        <Download size={14} />
                        Resume PDF
                    </a>
                    <ThemeToggle />
                </div>

                {/* Mobile Controls */}
                <div className="flex items-center gap-2 lg:hidden">
                    <ThemeToggle />
                    <button 
                        onClick={() => setIsMenuOpen((prev) => !prev)} 
                        className="p-2 text-foreground focus:outline-none" 
                        aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Overlay */}
                <div className={cn(
                    "fixed inset-0 bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center space-y-6 transition-all duration-300 lg:hidden",
                    isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}>
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="text-xl font-semibold text-foreground/90 hover:text-primary transition-colors duration-300"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.name}
                        </a>
                    ))}
                    <div className="flex items-center gap-4 pt-4">
                        <a
                            href="https://www.linkedin.com/in/shreya-bm-835538304"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 text-foreground bg-secondary rounded-xl"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a
                            href="/Shreya_B_M_Resume.pdf"
                            download="Shreya_B_M_Resume.pdf"
                            className="cosmic-button text-sm px-6 py-2.5"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <Download size={16} />
                            Download Resume
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};