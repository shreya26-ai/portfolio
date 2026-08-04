import { Briefcase, Calendar, MapPin, CheckCircle2, Building2, ExternalLink, Award } from "lucide-react";

const experiences = [
    {
        id: 1,
        role: "Artificial Intelligence Intern",
        company: "Rubixe AI",
        period: "Jan 2026 – May 2026 (5 mos)",
        location: "Bangalore Urban, Karnataka, India · Hybrid",
        summary: "Designed and developed an AI-powered Intelligent Meeting Moderator that automated enterprise Zoom status meetings using Large Language Models (LLMs), real-time speech processing, event-driven backend services, and native SDK integration.",
        highlights: [
            "Architected an event-driven backend using FastAPI, asynchronous processing, Zoom Webhooks, and Server-to-Server OAuth to automate meeting lifecycle management, participant registration, and moderator orchestration.",
            "Built a real-time speech monitoring pipeline using PyTorch-based Silero Voice Activity Detection (VAD) to detect participant speech, manage queue progression, and eliminate audio overlap through intelligent silence detection.",
            "Developed an LLM-powered transcript processing pipeline using Groq's Llama 3.3-70B, converting unstructured Zoom transcripts into structured JSON by extracting participant names, batch IDs, and weekly progress summaries.",
            "Engineered a native C# Windows SDK bridge to extend Zoom's administrative capabilities beyond standard REST APIs, enabling host-level meeting controls including microphone management and moderation workflows.",
            "Designed a scalable backend using PostgreSQL, SQLAlchemy, in-memory state management, FIFO queue processing, and Google Sheets integration to provide real-time visibility into participant progress.",
            "Optimized system reliability through asynchronous architecture, secure webhook authentication, OAuth token management, resilient API integrations, and robust exception handling for production deployment."
        ],
        tags: ["FastAPI", "Groq Llama 3.3-70B", "Silero VAD", "PyTorch", "C# SDK Bridge", "PostgreSQL", "SQLAlchemy", "Zoom OAuth"],
        metrics: "Sub-second Latency | Real-time Queue Processing | Automated Meeting Moderation",
        certificateUrl: "https://www.linkedin.com/in/shreya-bm-835538304/overlay/Position/2977358886/treasury/?profileId=ACoAAE2taakB2WSSr7oIntpJ9CEr7kcfqrsTq1g"
    },
    {
        id: 2,
        role: "Artificial Intelligence Intern",
        company: "Skyvion Technologies",
        period: "Aug 2025 – Dec 2025 (5 mos)",
        location: "United States · Remote",
        summary: "Contributed to the development of an AI-powered Faculty Expertise Matching Engine that automated the identification of domain experts for research proposals (RFPs).",
        highlights: [
            "Engineered an end-to-end document processing pipeline extracting information from faculty resumes using pypdf and transforming unstructured PDF content into structured JSON using OpenAI GPT-4o-mini with JSON mode and prompt engineering.",
            "Integrated MongoDB Atlas with PyMongo to replace mock datasets, designing a scalable NoSQL data layer for faculty profiles containing research interests, publications, teaching expertise, grants, patents, and academic achievements.",
            "Developed a Weighted Multi-Factor Matching Engine that ranked faculty expertise using six evaluation dimensions (research interests, technical skills, publications, funded projects, patents, collaboration history), providing richer recommendations than keyword matching.",
            "Implemented LLM-driven RFP Domain Decomposition, leveraging GPT models to automatically identify major research domains from proposal documents and recommend the most suitable faculty specialist for each sub-domain.",
            "Built an interactive Streamlit dashboard enabling users to upload research proposals and faculty resumes, visualize matching results, and receive explainable recommendations through detailed scoring breakdowns.",
            "Improved system robustness by refactoring application architecture, resolving schema inconsistencies, strengthening exception handling, and standardizing API configuration and environment management."
        ],
        tags: ["GPT-4o-mini", "MongoDB Atlas", "PyMongo", "Streamlit", "NoSQL", "pypdf", "RFP Matching Engine", "Python"],
        metrics: "6-Factor Matching Algorithm | Explainable Scoring | Streamlit Dashboard",
        certificateUrl: "https://www.linkedin.com/in/shreya-bm-835538304/overlay/Position/2977370023/treasury/?profileId=ACoAAE2taakB2WSSr7oIntpJ9CEr7kcfqrsTq1g"
    },
    {
        id: 3,
        role: "Student Intern",
        company: "Kasmo Global",
        period: "Jun 2025 – Aug 2025 (3 mos)",
        location: "Bengaluru, Karnataka, India · Hybrid",
        summary: "Gained hands-on experience with the Salesforce ecosystem by designing and implementing CRM solutions using declarative development tools for enterprise automation.",
        highlights: [
            "Developed Screen Flows to automate Lead creation and Contact management, simplifying customer onboarding and improving CRM efficiency.",
            "Built Record-Triggered Flows to automate business rules, including Account rating updates and Case lifecycle management based on predefined conditions.",
            "Configured role-based security using Organization-Wide Defaults (OWD), Profiles, Field-Level Security (FLS), Permission Sets, and Sharing Rules to safeguard sensitive financial information.",
            "Designed approval workflows for high-value loan opportunities, implementing automated approval routing, record locking, and approval status management to strengthen governance.",
            "Applied Salesforce best practices in low-code automation, workflow design, and CRM customization while collaborating on enterprise business scenarios."
        ],
        tags: ["Salesforce Screen Flows", "Record-Triggered Flows", "Field-Level Security (FLS)", "Permission Sets", "OWD Security", "CRM Customization"],
        metrics: "Enterprise Security Architecture | Automated Lead & Case Workflows",
        certificateUrl: "https://www.linkedin.com/in/shreya-bm-835538304/overlay/Position/2977351252/treasury/?profileId=ACoAAE2taakB2WSSr7oIntpJ9CEr7kcfqrsTq1g"
    },
    {
        id: 4,
        role: "Summer Intern",
        company: "Hitachi Energy",
        period: "Jun 2024 – Aug 2024 (3 mos)",
        location: "Bengaluru, Karnataka, India · On-site",
        summary: "Worked within the Digital & AI Team of the Controlling Capability Centre (CCC), building Microsoft Power Platform solutions to streamline employee onboarding, knowledge retrieval, and financial analytics.",
        highlights: [
            "AI-Powered Employee Onboarding Chatbot: Developed an intelligent chatbot using Microsoft Power Virtual Agents to streamline onboarding with company info, org hierarchy, internal apps, Microsoft Teams scheduling, employee search, bug reporting, and Bing search integration.",
            "SAP T-Code Information Portal: Built a Power Apps application enabling employees to search SAP T-codes using keywords or transaction codes, view descriptions and usage, and export in PDF, Excel, and Word formats.",
            "Financial Analytics Dashboard: Designed an interactive Power BI dashboard using three years of financial data, featuring Balance Sheet, Profit & Loss, Cash Flow, financial ratio analysis, and share-price trend visualizations.",
            "Collaborated with cross-functional controlling teams, gathered user requirements, designed application workflows, conducted user testing, and presented progress updates for iterative improvement."
        ],
        tags: ["MS Power Virtual Agents", "Power Apps", "Power BI", "SAP T-Codes", "Financial Dashboards", "Chatbots"],
        metrics: "3 Enterprise Applications | AI Chatbot + Power BI Financial Analytics",
        certificateUrl: "https://www.linkedin.com/in/shreya-bm-835538304/overlay/Position/2420144623/treasury/?profileId=ACoAAE2taakB2WSSr7oIntpJ9CEr7kcfqrsTq1g"
    }
];

export const ExperienceSection = () => {
    return (
        <section id="experience" className="py-20 px-4 relative bg-secondary/15">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-14 space-y-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-md">
                        Industry Experience
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold">
                        Work <span className="text-primary">Experience</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
                        My documented internship roles across AI Engineering, LLM deployment, Salesforce architecture, and enterprise analytics.
                    </p>
                </div>

                <div className="space-y-8">
                    {experiences.map((exp) => (
                        <div key={exp.id} className="gradient-border p-6 sm:p-8 rounded-2xl card-hover space-y-5">
                            {/* Header */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-border/60">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                                            {exp.role}
                                        </h3>
                                        <span className="text-xs font-semibold text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-md">
                                            Internship
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-base text-primary font-bold mt-1">
                                        <Building2 size={18} />
                                        {exp.company}
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs text-muted-foreground">
                                    <span className="inline-flex items-center gap-1.5 bg-card border border-border/80 px-3 py-1.5 rounded-lg font-medium text-foreground">
                                        <Calendar size={14} className="text-primary" />
                                        {exp.period}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <MapPin size={14} className="text-primary" />
                                        {exp.location}
                                    </span>
                                </div>
                            </div>

                            {/* Summary narrative */}
                            <p className="text-sm text-foreground/90 font-medium leading-relaxed italic border-l-2 border-primary/40 pl-3">
                                "{exp.summary}"
                            </p>

                            {/* Key Highlights Bullets */}
                            <div className="space-y-2.5">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Key Technical Contributions & Architecture</h4>
                                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                                    {exp.highlights.map((bullet, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5">
                                            <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                                            <span className="leading-relaxed">{bullet}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Metrics & Certificate bar */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-border/60">
                                <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-lg">
                                    <span>🚀 System Impact:</span>
                                    <span>{exp.metrics}</span>
                                </div>

                                <a
                                    href={exp.certificateUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-primary transition-colors border border-border/80 hover:border-primary/40 px-3.5 py-1.5 rounded-lg bg-card"
                                >
                                    <Award size={14} className="text-primary" />
                                    <span>View Internship Certificate</span>
                                    <ExternalLink size={12} />
                                </a>
                            </div>

                            {/* Skill Tags */}
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {exp.tags.map((tag, idx) => (
                                    <span key={idx} className="text-[11px] px-2.5 py-1 rounded-md bg-secondary/80 text-foreground font-medium border border-border/50">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
