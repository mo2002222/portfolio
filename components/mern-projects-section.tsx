"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Zap, Code } from "lucide-react";
import { useState } from "react";
import { mernProjects } from "@/lib/projects";

// const mernProjects = [
//   {
//     title: "Full-Stack E-commerce Platform",
//     description:
//       "Complete MERN stack e-commerce solution with user authentication, payment integration, admin dashboard, and real-time inventory management.",
//     image: "/ecommerce-platform.jpg",
//     technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe", "JWT"],
//     impact:
//       "Processed $50K+ in transactions with 99.9% uptime and 2s page load times",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Social Media Dashboard",
//     description:
//       "Real-time social media management platform with post scheduling, analytics, team collaboration, and multi-platform integration.",
//     image: "/social-media-dashboard.jpg",
//     technologies: [
//       "React",
//       "Redux",
//       "Node.js",
//       "MongoDB",
//       "Socket.io",
//       "Chart.js",
//     ],
//     impact:
//       "Manages 100+ social accounts with 40% increase in engagement rates",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Task Management Application",
//     description:
//       "Collaborative project management tool with drag-and-drop interface, real-time updates, file sharing, and team communication features.",
//     image: "/task-management-app.jpg",
//     technologies: [
//       "React",
//       "TypeScript",
//       "Express",
//       "MongoDB",
//       "WebSocket",
//       "Cloudinary",
//     ],
//     impact: "Improved team productivity by 35% across 20+ development teams",
//     github: "#",
//     live: "#",
//   },
// ];

export function MERNProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll
    ? mernProjects.length
    : Math.min(4, mernProjects.length);

  return (
    <section id="mern-projects" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Code className="h-8 w-8 text-primary" />
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                MERN Projects
              </h2>
            </div>
            <p className="text-xl text-muted-foreground">
              Full-stack web applications built with MongoDB, Express, React,
              and Node.js
            </p>
          </div>

          <div className="space-y-12">
            {mernProjects.slice(0, visible).map((project, index) => (
              <Card
                key={index}
                className="pt-0 overflow-hidden border-2 border-primary/10 hover:border-primary/30 transition-transform duration-300 hover:shadow-xl hover:scale-[1.01] group"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}
                >
                  <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <img
                      src={
                        project.image ||
                        "/placeholder.svg?height=400&width=600&query=modern web application interface"
                      }
                      alt={project.title}
                      className="w-full h-64 lg:h-full object-fit"
                    />
                  </div>
                  <div className="p-4 sm:p-6 lg:p-8 flex flex-col justify-center fade-up">
                    <CardHeader className="p-0 mb-4 sm:mb-6">
                      <CardTitle className="text-xl sm:text-2xl text-foreground mb-3">
                        {project.title}
                      </CardTitle>
                      <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                        {project.description}
                      </p>
                    </CardHeader>
                    <CardContent className="p-0 space-y-4 sm:space-y-6">
                      <div>
                        <h4 className="font-semibold text-foreground mb-3">
                          Technologies Used:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <Badge key={techIndex} variant="secondary">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* <div className="bg-primary/5 p-3 sm:p-4 rounded-lg border border-primary/20">
                        <div className="flex items-start gap-2">
                          <Zap className="h-5 w-5 text-primary mt-0.5" />
                          <div>
                            <h4 className="font-semibold text-foreground mb-1">
                              Impact:
                            </h4>
                              <p className="text-muted-foreground">
                              {project.impact}
                            </p>
                          </div> 
                        </div>
                      </div> */}

                      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <Button
                          asChild
                          variant="default"
                          size="sm"
                          className="w-full sm:w-auto"
                        >
                          <a
                            href={project.github}
                            target="_blank"
                            className="flex items-center gap-2"
                          >
                            <Github className="mr-2 h-4 w-4" />
                            View Code
                          </a>
                        </Button>

                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="w-full sm:w-auto bg-transparent"
                        >
                          <a
                            href={project.live}
                            target="_blank"
                            className="flex items-center gap-2"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Live Demo
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
            {mernProjects.length > 4 && (
              <div className="flex justify-center gap-4 mt-8">
                <Button
                  onClick={() => setShowAll((s) => !s)}
                  variant="ghost"
                  size="lg"
                  className="px-6 py-3 bg-primary text-white hover:bg-[#6f41be]"
                >
                  {showAll
                    ? "Show less"
                    : `View more (${mernProjects.length - 4})`}
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="px-6 py-3"
                >
                  <a href="/all-projects">All Projects</a>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
