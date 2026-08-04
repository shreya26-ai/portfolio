import { GraduationCap, Award, BookOpen, Star, Linkedin, ExternalLink } from "lucide-react";

export const EducationSection = () => {
    return (
        <section id="education" className="py-20 px-4 relative">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-14 space-y-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-md">
                        Academic Credentials
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold">
                        Education & <span className="text-primary">Recognition</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
                        Academic qualifications from Vidyashilp University, honors, and university leadership background.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Education Card */}
                    <div className="lg:col-span-6 space-y-5">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                                <GraduationCap size={22} />
                            </div>
                            <h3 className="text-2xl font-bold text-foreground">Education</h3>
                        </div>

                        <div className="gradient-border p-6 rounded-2xl space-y-4 relative group">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-4">
                                <div>
                                    <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                                        Vidyashilp University
                                    </h4>
                                    <p className="text-sm font-medium text-primary">Bengaluru, Karnataka, India</p>
                                </div>
                                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-semibold text-center">
                                    Graduated
                                </span>
                            </div>

                            <div className="space-y-1.5">
                                <p className="text-base font-bold text-foreground leading-snug">
                                    B.Tech (Hons) Computer Science
                                </p>
                                <p className="text-sm font-semibold text-primary">
                                    Specialization in Data Science • Minor in Psychology
                                </p>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-border/60 text-xs">
                                <span className="text-muted-foreground font-medium">Academic Grade</span>
                                <span className="text-base font-extrabold text-foreground bg-primary/10 border border-primary/20 px-3 py-1 rounded-lg">
                                    <span className="text-primary">8.1 CGPA</span>
                                </span>
                            </div>

                            <div className="space-y-2 pt-2">
                                <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Focus Areas</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {["Data Science", "Machine Learning", "Generative AI", "Deep Learning", "Cognitive Psychology", "Statistical Data Analysis"].map((tag, idx) => (
                                        <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-secondary/80 text-foreground font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Honors & Achievements */}
                    <div className="lg:col-span-6 space-y-5">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                                <Award size={22} />
                            </div>
                            <h3 className="text-2xl font-bold text-foreground">Honors & Roles</h3>
                        </div>

                        <div className="space-y-4">
                            {/* Hackathon */}
                            <div className="gradient-border p-5 rounded-2xl card-hover space-y-2.5">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-center gap-2 text-foreground font-bold text-base">
                                        <Star size={18} className="text-amber-500 fill-amber-500 shrink-0" />
                                        <h4>GSTN Analytics Hackathon</h4>
                                    </div>
                                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full shrink-0">
                                        Oct 2024
                                    </span>
                                </div>

                                <p className="text-xs font-bold text-primary">
                                    Shortlisted Finalist (Top 17 Nationwide)
                                </p>

                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Developed a predictive analytics model for GST compliance and advanced to jury interviews among top shortlisted teams across India.
                                </p>
                            </div>

                            {/* Writing Centre */}
                            <div className="gradient-border p-5 rounded-2xl card-hover space-y-2.5">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-center gap-2 text-foreground font-bold text-base">
                                        <BookOpen size={18} className="text-primary shrink-0" />
                                        <h4>Student Assistant – Writing Centre</h4>
                                    </div>
                                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full shrink-0">
                                        Jan 2024
                                    </span>
                                </div>

                                <p className="text-xs font-semibold text-foreground/90">
                                    Vidyashilp University
                                </p>

                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Facilitated academic writing workshops, peer review sessions, and communication initiatives for undergraduate students.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
