import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="py-10 px-4 border-t border-border/60 bg-card/60 backdrop-blur-md">
            <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-5">
                
                <div className="text-center md:text-left space-y-1">
                    <p className="text-sm font-bold text-foreground">
                        Shreya B M <span className="text-primary">•</span> AI & Data Science Engineer
                    </p>
                    <p className="text-xs text-muted-foreground">
                        &copy; {new Date().getFullYear()} Shreya B M. All rights reserved.
                    </p>
                </div>

                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                    <a 
                        href="https://www.linkedin.com/in/shreya-bm-835538304" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors flex items-center gap-1.5 font-medium"
                    >
                        <Linkedin size={15} />
                        LinkedIn
                    </a>
                    <a 
                        href="https://github.com/shreyabm" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors flex items-center gap-1.5 font-medium"
                    >
                        <Github size={15} />
                        GitHub
                    </a>
                    <a 
                        href="mailto:shreyabm26@gmail.com" 
                        className="hover:text-primary transition-colors flex items-center gap-1.5 font-medium"
                    >
                        <Mail size={15} />
                        Email
                    </a>
                </div>

                <div>
                    <a 
                        href="#hero" 
                        className="p-2.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-200 inline-flex items-center justify-center border border-primary/20"
                        title="Back to Top"
                    >
                        <ArrowUp size={16} />
                    </a>
                </div>

            </div>
        </footer>
    );
};