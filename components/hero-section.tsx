import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { useCallback } from "react";

export function HeroSection() {

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted scroll-mt-20"
    >
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Image */}
          <div className="mb-8">
            <img
              src="/professional-developer-headshot.png"
              alt="Professional headshot"
              className="w-48 h-48 rounded-full mx-auto border-4 border-primary shadow-2xl"
            />
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance">
            MERN Stack Developer
            <span className="block text-primary">& AI Engineer</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Crafting innovative web applications with React expertise and
            cutting-edge AI solutions. Passionate about creating impactful
            digital experiences that drive business growth.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a href="#contact"  className="text-lg px-8 py-2 cursor-pointer rounded-md border-gray-700 flex items-center bg-[#5c2eac] hover:bg-[#7035d4] text-white">
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </a>
            <a
              className="text-lg px-5 py-2 flex  hover:bg-[#5c2eac] rounded-md border border-gray-300 hover:text-white"
              href="/Mohamed_Ali_web_CV.pdf "
              download="Mohamed Ali.pdf"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Web Resume
            </a>
            <a
              className="text-lg px-5 py-2 flex  hover:bg-[#5c2eac] rounded-md border border-gray-300 hover:text-white"
              href="/Mohamed_Ali_AI_CV_ATS_Optimized.pdf"
              download="Mohamed Ali.pdf"
            >
              <Download className="mr-2 h-5 w-5" />
              Download AI Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-2 ">
            <a
              href="https://github.com/mo2002222"
              className="p-3 text-center cursor-pointer hover:bg-[#5c2eac] hover:text-white rounded-md"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/maboabdallah2002"
              className="cursor-pointer hover:bg-[#5c2eac] hover:text-white text-center p-3 rounded-md"
              target="_blank"
              rel="noopener noreferrer" 
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
