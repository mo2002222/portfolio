import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { EducationSection } from "@/components/education-section"
import { CertificationsSection } from "@/components/certifications-section"
import { SkillsSection } from "@/components/skills-section"
import { AIProjectsSection } from "@/components/ai-projects-section"
import { MERNProjectsSection } from "@/components/mern-projects-section"
import { ContactSection } from "@/components/contact-section"

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-background scroll-smooth">
      <Navbar />
      <div className="pt-16">
        <div id="home">
          <HeroSection />
        </div>
        <div id="education">
          <EducationSection />
        </div>
        <CertificationsSection />
        <div id="skills">
          <SkillsSection />
        </div>
        <AIProjectsSection />
        <MERNProjectsSection />
        <div id="contact">
          <ContactSection />
        </div>
      </div>
    </main>
  )
}
