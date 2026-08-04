import { Navbar } from "../components/Navbar";
import { StarBackground } from "../components/StarBackground";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { SkillsSection } from "../components/SkillsSection";
import { EducationSection } from "../components/EducationSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export const Home = () => {
    return (
        <div className="bg-background text-foreground min-h-screen relative overflow-hidden">
            {/* Background Effects */}
            <StarBackground />

            {/* Navigation */}
            <Navbar />
            
            {/* Main Content */}
            <main className="relative z-10">
                <HeroSection />
                <AboutSection />
                <ExperienceSection />
                <ProjectsSection />
                <SkillsSection />
                <EducationSection />
                <ContactSection />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};