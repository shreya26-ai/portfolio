import { ArrowDown, Download, Linkedin, Brain, Code2, Database, Award, MapPin } from "lucide-react";

export const HeroSection = () => {
    return (
        <section id="hero" className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 pt-28 pb-16 overflow-hidden">
            <div className="container max-w-6xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left Text Column */}
                <div className="lg:col-span-7 text-center lg:text-left space-y-6">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide opacity-0 animate-fade-in">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        AI & Machine Learning Engineer • Data Scientist
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                        <span className="block opacity-0 animate-fade-in text-foreground">Hi, I'm</span>
                        <span className="text-gradient opacity-0 animate-fade-in-delay-1 inline-block mt-1">
                            Shreya B M
                        </span>
                    </h1>

                    <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed opacity-0 animate-fade-in-delay-2">
                        Graduated with a <span className="text-foreground font-semibold">B.Tech (Hons) Computer Science</span> with a specialization in <span className="text-primary font-medium">Data Science</span> and a minor in <span className="text-primary font-medium">Psychology</span> from Vidyashilp University (<strong className="text-foreground">8.1 CGPA</strong>).
                    </p>

                    <p className="text-sm text-muted-foreground/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed opacity-0 animate-fade-in-delay-2">
                        Specializing in production <span className="text-foreground font-medium">Generative AI systems</span>, <span className="text-foreground font-medium">LLM deployment (Llama 3.3-70B, GPT-4o)</span>, <span className="text-foreground font-medium">Computer Vision</span>, and <span className="text-foreground font-medium">Data Analytics</span>.
                    </p>

                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2 opacity-0 animate-fade-in-delay-3">
                        <a href="#projects" className="cosmic-button">
                            <Code2 size={16} />
                            View Featured Projects
                        </a>

                        <a
                            href="https://www.linkedin.com/in/shreya-bm-835538304"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-primary/30 bg-card hover:bg-primary/5 text-foreground text-sm font-semibold transition-all duration-200"
                        >
                            <Linkedin size={16} className="text-primary" />
                            LinkedIn Profile
                        </a>

                        <a
                            href="/Shreya_B_M_Resume.pdf"
                            download="Shreya_B_M_Resume.pdf"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/60 text-sm font-medium transition-colors"
                        >
                            <Download size={15} />
                            Resume PDF
                        </a>
                    </div>

                    {/* Highlights Metric Strip */}
                    <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border/70 max-w-xl mx-auto lg:mx-0 opacity-0 animate-fade-in-delay-4">
                        <div className="text-center lg:text-left">
                            <span className="text-2xl font-extrabold text-foreground">8.1</span>
                            <p className="text-xs text-muted-foreground font-medium mt-0.5">CGPA Honors</p>
                        </div>
                        <div className="text-center lg:text-left">
                            <span className="text-2xl font-extrabold text-primary">4</span>
                            <p className="text-xs text-muted-foreground font-medium mt-0.5">AI Internships</p>
                        </div>
                        <div className="text-center lg:text-left">
                            <span className="text-2xl font-extrabold text-foreground">Top 17</span>
                            <p className="text-xs text-muted-foreground font-medium mt-0.5">GSTN Hackathon Finalist</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Clean Profile Card */}
                <div className="lg:col-span-5 flex justify-center opacity-0 animate-fade-in-delay-2">
                    <div className="w-full max-w-sm">
                        <div className="bg-card border border-border/80 rounded-2xl p-6 shadow-xl space-y-5">
                            <div className="relative w-44 h-44 mx-auto rounded-xl overflow-hidden border border-border/80 shadow-md">
                                <img 
                                    src="/shreya_profile.jpg" 
                                    alt="Shreya B M" 
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="text-center space-y-1">
                                <h3 className="text-xl font-bold text-foreground">Shreya B M</h3>
                                <p className="text-xs text-primary font-semibold flex items-center justify-center gap-1">
                                    <MapPin size={13} />
                                    Bengaluru, Karnataka, India
                                </p>
                            </div>

                            <div className="space-y-2 pt-2 border-t border-border/60 text-xs text-muted-foreground">
                                <div className="flex items-center justify-between py-1">
                                    <span>Degree</span>
                                    <span className="font-semibold text-foreground">B.Tech (Hons) CS</span>
                                </div>
                                <div className="flex items-center justify-between py-1">
                                    <span>Specialization</span>
                                    <span className="font-semibold text-foreground">Data Science</span>
                                </div>
                                <div className="flex items-center justify-between py-1">
                                    <span>Minor</span>
                                    <span className="font-semibold text-foreground">Psychology</span>
                                </div>
                                <div className="flex items-center justify-between py-1">
                                    <span>Grade</span>
                                    <span className="font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">8.1 CGPA</span>
                                </div>
                                <div className="flex items-center justify-between py-1">
                                    <span>Status</span>
                                    <span className="text-emerald-500 font-semibold flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                                        Graduated
                                    </span>
                                </div>
                            </div>

                            <div className="pt-2">
                                <a 
                                    href="https://www.linkedin.com/in/shreya-bm-835538304"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full cosmic-button text-xs py-2"
                                >
                                    <Linkedin size={14} />
                                    Connect on LinkedIn
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Scroll Indicator */}
            <div className="mt-12 flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity">
                <span className="text-[11px] text-muted-foreground mb-1 tracking-wider uppercase font-medium">Explore Profile</span>
                <ArrowDown className="h-4 w-4 text-primary animate-bounce" />
            </div>
        </section>
    );
};