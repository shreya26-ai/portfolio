import { useState } from "react";
import { Github, ExternalLink, Sparkles, X, Activity, BarChart3, Layers, CheckCircle2, Sliders, ShieldCheck } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "AI Art Generator with Emotion Personalization & Forecasting",
        category: "Deep Learning & Generative AI",
        period: "May 2025",
        shortDescription: "End-to-end generative AI system that classifies facial emotion profiles, synthesizes emotion-conditioned artwork via DCGANs, and forecasts aesthetic preference shifts over time.",
        image: "/projects/ai_art_generator.jpg",
        tags: ["PyTorch", "VGG16", "DCGAN", "Style Transfer", "FastAPI", "Python"],
        githubUrl: "https://github.com/shreyabm/ai-art-generator-emotion",
        liveUrl: "https://shreyabm.github.io/ai-art-generator",
        metrics: [
            { label: "Emotion Accuracy", value: "90.0%" },
            { label: "Training Dataset", value: "57,000+ Labeled Images" },
            { label: "Generative Model", value: "DCGAN + Style Transfer" },
            { label: "Inference Speed", value: "~45ms / Image" }
        ],
        detailedContext: [
            "Architected a two-stage deep learning pipeline: Stage 1 fine-tunes a VGG16 convolutional backbone on 57,000+ facial/emotion dataset images to yield a 90% multi-class emotion classifier.",
            "Stage 2 conditions a Deep Convolutional GAN (DCGAN) on the latent emotion embedding vector, allowing real-time synthesis of art matching specific psychological mood states.",
            "Implemented an adaptive neural style transfer module to apply artistic textures (Impressionist, Abstract, Surrealism) based on predicted user emotional resonance.",
            "Engineered a forecasting pipeline that analyzes sequential user interaction logs to project aesthetic preference trends and personalized art recommendations."
        ],
        dashboardData: {
            title: "Emotion Classification & Generative Art Telemetry",
            chartTitle: "VGG16 Training & Validation Performance Curve",
            stats: [
                { name: "Emotion Classes", val: "7 (Happy, Sad, Angry, Fear, Surprise, Disgust, Neutral)" },
                { name: "DCGAN Latent Vector", val: "100-dimensional noise + 7-dim emotion condition" },
                { name: "Style Loss Weight", val: "1e-2 Content / 1e-4 Style Ratio" }
            ],
            metricsList: [
                "Fine-tuned VGG16 backbone achieved 90% validation accuracy on 57K image dataset.",
                "Discriminator loss converged stably with Spectral Normalization to prevent mode collapse.",
                "Inference pipeline optimized for batch processing via PyTorch TorchScript."
            ]
        }
    },
    {
        id: 2,
        title: "Coronary Heart Disease Prediction (ML Final Assignment)",
        category: "Clinical Machine Learning & Diagnostics",
        period: "Dec 2024",
        description: "High-precision clinical ML framework built on the Framingham Heart Study dataset, engineered for early cardiovascular risk detection with SMOTE balancing and diagnostic recall optimization.",
        image: "/projects/heart_disease_predict.jpg",
        tags: ["Python", "Ensemble ML", "SMOTE", "Scikit-Learn", "XGBoost", "Framingham Dataset"],
        githubUrl: "https://github.com/shreyabm/coronary-heart-disease-prediction",
        liveUrl: "https://shreyabm.github.io/heart-disease-predictor",
        metrics: [
            { label: "Model Accuracy", value: "93.2%" },
            { label: "Diagnostic Recall", value: "0.92 (High Sensitivity)" },
            { label: "Class Balancing", value: "SMOTE Oversampling" },
            { label: "Primary Dataset", value: "Framingham Heart Study" }
        ],
        detailedContext: [
            "Conducted diagnostic machine learning modeling on the 10-year Framingham Heart Study clinical dataset containing demographic, behavioral, and medical risk factors.",
            "Addressed severe target class imbalance using Synthetic Minority Over-sampling Technique (SMOTE), ensuring the model prioritizes false-negative minimization in clinical risk prediction.",
            "Constructed an Ensemble Stacking Classifier combining XGBoost, Random Forest, and Logistic Regression with optimal decision threshold tuning.",
            "Achieved 93.2% overall accuracy and boosted diagnostic recall to 0.92, ensuring 92% of true positive heart disease risks are correctly flagged for medical intervention."
        ],
        dashboardData: {
            title: "Framingham Heart Disease Diagnostic Analytics Dashboard",
            chartTitle: "Clinical Feature Importance Ranking",
            stats: [
                { name: "Top Predictor 1", val: "Systolic Blood Pressure (SysBP)" },
                { name: "Top Predictor 2", val: "Age & Total Cholesterol" },
                { name: "Top Predictor 3", val: "Glucose & CigsPerDay" },
                { name: "ROC-AUC Score", val: "0.946 Area Under Curve" }
            ],
            metricsList: [
                "SMOTE oversampling eliminated 85:15 target imbalance without synthetic noise overfitting.",
                "Threshold optimization tuned decision boundary from 0.50 down to 0.38 for maximum clinical recall.",
                "Ensemble model validated via 10-Fold Stratified Cross-Validation."
            ]
        }
    },
    {
        id: 3,
        title: "EDA of Fatal Police Encounters (EDA Final Assignment)",
        category: "Statistical Data Science & Policy Analytics",
        period: "Dec 2023",
        description: "Comprehensive statistical and exploratory data science project analyzing 10,000+ incident records to extract demographic patterns, spatial trends, and situational risk factors.",
        image: "/projects/fatal_encounters_eda.jpg",
        tags: ["Python", "Pandas", "Seaborn", "Matplotlib", "Statistical EDA", "Geospatial Analysis"],
        githubUrl: "https://github.com/shreyabm/fatal-police-encounters-eda",
        liveUrl: "https://shreyabm.github.io/police-encounters-eda",
        metrics: [
            { label: "Records Analyzed", value: "10,000+ Incidents" },
            { label: "Demographic Variables", value: "Race, Age, Gender, Mental Illness" },
            { label: "Geospatial Coverage", value: "50 US States + Counties" },
            { label: "Analysis Toolkit", value: "Pandas, Seaborn, SciPy" }
        ],
        detailedContext: [
            "Wrangled, cleaned, and standardized a complex multi-decade dataset of 10,000+ fatal law enforcement encounter records, resolving missing values and inconsistencies.",
            "Performed multi-variate statistical hypothesis testing, correlation analysis, and chi-squared test of independence across demographic and regional variables.",
            "Constructed interactive state-by-state heatmaps and demographic stacked bar visualizations to highlight geographic clustering and racial disparity trends.",
            "Compiled a detailed empirical research report offering data-backed insights for policy reform and public safety accountability."
        ],
        dashboardData: {
            title: "Exploratory Data Analysis & Spatial Demographics Dashboard",
            chartTitle: "Demographic & Incident Trigger Analytics",
            stats: [
                { name: "Primary Key", val: "Incident ID / State FIPS Code" },
                { name: "Data Cleaning", val: "Regex Wrangle & Imputation" },
                { name: "Significance Test", val: "p < 0.001 Chi-Square Stat" }
            ],
            metricsList: [
                "Standardized non-uniform state reporting formats into a clean schema.",
                "Identified high-density geographic clusters with regional per-capita scaling.",
                "Generated interactive Seaborn correlation matrices for incident factors."
            ]
        }
    }
];

export const ProjectsSection = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" className="py-20 px-4 relative">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-14 space-y-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-md">
                        Technical Portfolio
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold">
                        Featured <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
                        Deep learning architectures, clinical machine learning models, and statistical data science assignments.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div 
                            key={project.id} 
                            className="group bg-card rounded-2xl overflow-hidden border border-border/80 hover:border-primary/50 shadow-md card-hover flex flex-col h-full"
                        >
                            {/* Visual Preview Banner */}
                            <div className="relative h-52 overflow-hidden bg-secondary/30">
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                                />
                                <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-md px-3 py-1 rounded-md text-xs font-semibold text-primary border border-border/80">
                                    {project.period}
                                </div>
                            </div>

                            {/* Content Details */}
                            <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                                <div className="space-y-3">
                                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                                        {project.category}
                                    </span>
                                    <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                                        {project.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                        {project.description}
                                    </p>
                                </div>

                                {/* Key Metrics Bar */}
                                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/60">
                                    {project.metrics.slice(0, 2).map((m, idx) => (
                                        <div key={idx} className="bg-secondary/40 p-2 rounded-lg text-center border border-border/40">
                                            <p className="text-[10px] text-muted-foreground font-medium">{m.label}</p>
                                            <p className="text-xs font-extrabold text-foreground">{m.value}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Tech Stack Tags */}
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    {project.tags.map((tag, idx) => (
                                        <span key={idx} className="text-[11px] px-2 py-0.5 rounded-md bg-secondary/80 text-foreground font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Action Buttons */}
                                <div className="space-y-2 pt-3 border-t border-border/60">
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        className="w-full cosmic-button text-xs py-2 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/30"
                                    >
                                        <BarChart3 size={14} />
                                        View Architecture & Dashboard Metrics
                                    </button>

                                    <div className="flex items-center justify-between pt-1 text-xs">
                                        <a 
                                            href={project.githubUrl} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 font-semibold text-muted-foreground hover:text-primary transition-colors"
                                        >
                                            <Github size={14} />
                                            Source Repository
                                        </a>
                                        <a 
                                            href={project.liveUrl} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                                        >
                                            Live Demo
                                            <ExternalLink size={12} />
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Interactive Dashboard Modal */}
            {selectedProject && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
                    <div className="bg-card border border-border/80 w-full max-w-3xl rounded-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative">
                        
                        {/* Close button */}
                        <button 
                            onClick={() => setSelectedProject(null)}
                            className="absolute top-5 right-5 p-2 rounded-lg bg-secondary text-foreground hover:text-primary transition-colors cursor-pointer"
                        >
                            <X size={20} />
                        </button>

                        <div>
                            <span className="text-xs font-semibold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-md">
                                {selectedProject.category}
                            </span>
                            <h3 className="text-2xl font-bold text-foreground mt-2">
                                {selectedProject.title}
                            </h3>
                        </div>

                        {/* Telemetry Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-secondary/30 p-4 rounded-xl border border-border/60">
                            {selectedProject.metrics.map((m, idx) => (
                                <div key={idx} className="text-center">
                                    <p className="text-[11px] text-muted-foreground font-medium">{m.label}</p>
                                    <p className="text-sm font-extrabold text-primary mt-0.5">{m.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Detailed Context Bullets */}
                        <div className="space-y-3">
                            <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                                <Layers size={16} className="text-primary" />
                                Engineering Architecture & Methodology
                            </h4>
                            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                {selectedProject.detailedContext.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-2.5">
                                        <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Professional Dashboard Telemetry */}
                        <div className="p-5 rounded-xl bg-card border border-primary/20 space-y-4 shadow-sm">
                            <div className="flex items-center justify-between border-b border-border/60 pb-3">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                                    <Activity size={15} />
                                    {selectedProject.dashboardData.title}
                                </h4>
                                <span className="text-[10px] font-semibold bg-emerald-500/10 text-emerald-500 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                                    Production Metrics
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                                {selectedProject.dashboardData.stats.map((stat, idx) => (
                                    <div key={idx} className="p-3 rounded-lg bg-secondary/40 border border-border/40">
                                        <p className="text-[10px] text-muted-foreground font-medium">{stat.name}</p>
                                        <p className="text-xs font-bold text-foreground mt-0.5">{stat.val}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-1.5 text-xs text-muted-foreground">
                                {selectedProject.dashboardData.metricsList.map((msg, idx) => (
                                    <p key={idx} className="flex items-center gap-2">
                                        <ShieldCheck size={14} className="text-primary shrink-0" />
                                        <span>{msg}</span>
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* Modal Action Footer */}
                        <div className="flex items-center justify-end gap-3 pt-2 border-t border-border/60">
                            <a
                                href={selectedProject.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cosmic-button text-xs py-2 px-4"
                            >
                                <Github size={14} />
                                View Code Repository
                            </a>
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="px-4 py-2 rounded-xl border border-border text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                            >
                                Close Dashboard
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </section>
    );
};