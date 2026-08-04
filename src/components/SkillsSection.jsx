import { useState } from "react";
import { Code2, Brain, Database, Wrench, Cpu, Users, Sparkles, MessageSquare } from "lucide-react";

const skills = [
    // Languages
    { name: "Python", category: "languages", level: "Advanced", icon: "🐍" },
    { name: "C Language", category: "languages", level: "Intermediate", icon: "⚙️" },
    { name: "SQL", category: "languages", level: "Advanced", icon: "🗄️" },

    // Data Science & AI
    { name: "FastAPI", category: "ai_ml", level: "Expert", icon: "⚡" },
    { name: "Convolutional Neural Nets (CNNs)", category: "ai_ml", level: "Advanced", icon: "🧠" },
    { name: "Generative Adversarial Nets (GANs)", category: "ai_ml", level: "Advanced", icon: "🎨" },
    { name: "LSTMs & Recurrent Networks", category: "ai_ml", level: "Advanced", icon: "🔄" },
    { name: "Pandas & Exploratory Data Analysis", category: "ai_ml", level: "Expert", icon: "📊" },
    { name: "Matplotlib & Seaborn", category: "ai_ml", level: "Expert", icon: "📈" },
    { name: "Silero Voice Activity Detection (VAD)", category: "ai_ml", level: "Advanced", icon: "🎙️" },
    { name: "VGG16 & DCGAN Architecture", category: "ai_ml", level: "Advanced", icon: "🖼️" },

    // Technologies & LLMs
    { name: "GPT-4o / Prompt Engineering", category: "technologies", level: "Expert", icon: "🤖" },
    { name: "Llama 3.3-70B via Groq LPU", category: "technologies", level: "Advanced", icon: "🦙" },
    { name: "NetworkX (Knowledge Graphs)", category: "technologies", level: "Advanced", icon: "🕸️" },
    { name: "Pyvis Tech-Stack Visualizers", category: "technologies", level: "Advanced", icon: "🌐" },

    // Tools & Analytics
    { name: "Streamlit Dashboards", category: "tools", level: "Expert", icon: "🎈" },
    { name: "Tableau & Power BI", category: "tools", level: "Advanced", icon: "📊" },
    { name: "MS Power Platform & Power Apps", category: "tools", level: "Advanced", icon: "💻" },
    { name: "MySQL Database", category: "tools", level: "Advanced", icon: "💾" },
    { name: "Salesforce Architecture & Workflows", category: "tools", level: "Advanced", icon: "☁️" },
    { name: "Git & Version Control", category: "tools", level: "Advanced", icon: "🌿" },

    // Soft Skills & Leadership (Includes Communication!)
    { name: "Communication", category: "soft_skills", level: "Expert", icon: "💬" },
    { name: "Public Speaking", category: "soft_skills", level: "Expert", icon: "🎤" },
    { name: "Academic Writing & Research", category: "soft_skills", level: "Expert", icon: "📝" },
    { name: "Mentoring & Peer Tutoring", category: "soft_skills", level: "Advanced", icon: "💡" },
    { name: "Workshop Facilitation", category: "soft_skills", level: "Advanced", icon: "🤝" }
];

const categories = [
    { id: "all", label: "All Skills", icon: Sparkles },
    { id: "languages", label: "Languages", icon: Code2 },
    { id: "ai_ml", label: "AI & Data Science", icon: Brain },
    { id: "technologies", label: "LLMs & Graphs", icon: Cpu },
    { id: "tools", label: "Tools & Analytics", icon: Wrench },
    { id: "soft_skills", label: "Soft Skills & Communication", icon: MessageSquare }
];

export const SkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredSkills = activeCategory === "all" 
        ? skills 
        : skills.filter(skill => skill.category === activeCategory);

    return (
        <section id="skills" className="py-20 px-4 relative bg-secondary/15">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-14 space-y-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-md">
                        Technical Matrix
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold">
                        Skills & <span className="text-primary">Competencies</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
                        Core technical stack, AI frameworks, data science libraries, and communication soft skills.
                    </p>
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-10">
                    {categories.map((cat) => {
                        const Icon = cat.icon;
                        const isActive = activeCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                                    isActive 
                                        ? "bg-primary text-primary-foreground shadow-sm" 
                                        : "bg-card border border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                                }`}
                            >
                                <Icon size={14} />
                                {cat.label}
                            </button>
                        );
                    })}
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {filteredSkills.map((skill, index) => (
                        <div 
                            key={index} 
                            className="bg-card p-4 rounded-xl border border-border/80 hover:border-primary/40 shadow-2xs card-hover flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">{skill.icon}</span>
                                <div>
                                    <h3 className="font-bold text-sm text-foreground">{skill.name}</h3>
                                    <p className="text-[11px] text-muted-foreground mt-0.5 uppercase tracking-wide">
                                        {skill.category.replace('_', ' ')}
                                    </p>
                                </div>
                            </div>

                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                                {skill.level}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};