import { Code, User, Briefcase, Download, Brain, Sparkles, GraduationCap, MapPin, Linkedin, MessageSquare } from "lucide-react";

export const AboutSection = () => {
    return (
        <section id="about" className="py-20 px-4 relative">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-14 space-y-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-md">
                        Executive Overview
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold">
                        About <span className="text-primary">Me</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
                        Bridging Artificial Intelligence, Data Science, and Human Psychology to construct intelligent, high-performing software systems.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                    
                    {/* Left Column: Narrative */}
                    <div className="lg:col-span-7 space-y-5 flex flex-col justify-between">
                        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                            <h3 className="text-2xl font-bold text-foreground">
                                Professional Biography
                            </h3>

                            <p>
                                I am a graduate holding a <strong className="text-foreground">B.Tech (Hons) Computer Science with a specialization in Data Science and a minor in Psychology</strong> from <strong className="text-foreground">Vidyashilp University, Bengaluru</strong>, graduating with an academic record of <strong className="text-primary font-bold">8.1 CGPA</strong>.
                            </p>

                            <p>
                                My engineering background combines robust software engineering principles with deep technical domain expertise across <strong className="text-foreground">Generative AI, Large Language Models (LLMs), Computer Vision, and Statistical Data Analysis</strong>. Across my internship experiences at <span className="text-foreground font-semibold">RUBIXE AI</span> and <span className="text-foreground font-semibold">Skyvion Technologies</span>, I have engineered production FastAPI bots using Llama 3.3-70B & Silero VAD ({"<32ms"} latency), developed GPT-4o resume extraction pipelines (98% accuracy), and constructed NetworkX Knowledge Graphs that accelerated staffing workflows by 35%.
                            </p>

                            <p>
                                By combining <strong className="text-foreground">Data Science with a Minor in Psychology</strong>, I bring a unique dual perspective: mathematically sound AI model architecture combined with an intuitive understanding of human cognition, effective communication, and human-in-the-loop system design.
                            </p>
                        </div>

                        {/* Quick Info Bar */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
                            <div className="p-4 rounded-xl bg-card border border-border/80 flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                                    <GraduationCap size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground font-medium">Education & Honors</p>
                                    <p className="text-sm font-semibold text-foreground">B.Tech (Hons) CS (Data Science) • 8.1 CGPA</p>
                                </div>
                            </div>

                            <div className="p-4 rounded-xl bg-card border border-border/80 flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground font-medium">Location</p>
                                    <p className="text-sm font-semibold text-foreground">Bengaluru, Karnataka, India</p>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <a 
                                href="https://www.linkedin.com/in/shreya-bm-835538304" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="cosmic-button"
                            >
                                <Linkedin size={16} />
                                View LinkedIn Profile
                            </a>

                            <a
                                href="/Shreya_B_M_Resume.pdf"
                                download="Shreya_B_M_Resume.pdf"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-foreground hover:bg-secondary/60 transition-colors font-medium text-sm"
                            >
                                <Download size={16} />
                                Download Resume
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Core Competencies Grid */}
                    <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
                        <div className="gradient-border p-5 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                    <Brain className="h-5 w-5" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="font-bold text-base text-foreground">Generative AI & Voice Bots</h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        FastAPI Host Bots, Llama 3.3-70B via Groq LPU, GPT-4o resume parsing, Silero VAD voice moderation.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="gradient-border p-5 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                    <Code className="h-5 w-5" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="font-bold text-base text-foreground">Deep Learning & Computer Vision</h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        CNNs, GANs (DCGAN), VGG16 fine-tuning, style transfer pipelines, emotion classification (90% accuracy).
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="gradient-border p-5 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                    <Sparkles className="h-5 w-5" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="font-bold text-base text-foreground">Data Science & Knowledge Graphs</h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        NetworkX Knowledge Graphs, Pyvis visualizers, statistical EDA with Pandas & Seaborn on 10K+ datasets.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="gradient-border p-5 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                    <MessageSquare className="h-5 w-5" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="font-bold text-base text-foreground">Psychology & Communication</h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        Interdisciplinary cognitive research, stakeholder communication, mentoring, and academic writing.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};