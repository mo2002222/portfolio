"use client";
import { mernProjects, aiProjects } from "@/lib/projects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Code, Brain } from "lucide-react";

export default function AllProjectsPage() {
  return (
    <main className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-16">
            All Projects
          </h1>

          {/* MERN Projects Section */}
          <section className="mb-20">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Code className="h-8 w-8 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">MERN Projects</h2>
            </div>
            <div className="space-y-12">
              {mernProjects.map((project, index) => (
                <Card
                  key={index}
                  className="overflow-hidden border-2 border-primary/10 hover:border-primary/30 transition-transform duration-300 hover:shadow-xl hover:scale-[1.01] group"
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${
                      index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                    }`}
                  >
                    <div
                      className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}
                    >
                      <img
                        src={
                          project.image ||
                          "/placeholder.svg?height=400&width=600&query=modern web application interface"
                        }
                        alt={project.title}
                        className="w-full h-64 lg:h-full object-fit"
                      />
                    </div>
                    <div className="p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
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
            </div>
          </section>

          {/* AI Projects Section */}
          <section>
            <div className="flex items-center justify-center gap-3 mb-8">
              <Brain className="h-8 w-8 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">AI Projects</h2>
            </div>
            <div className="space-y-12">
              {aiProjects.map((project, index) => (
                <Card
                  key={index}
                  className="overflow-hidden border-2 border-primary/10 hover:border-primary/30 transition-transform duration-300 hover:shadow-xl hover:scale-[1.01] group"
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${
                      index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                    }`}
                  >
                    <div
                      className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}
                    >
                      <img
                        src={
                          project.image ||
                          "/placeholder.svg?height=400&width=600&query=AI machine learning interface"
                        }
                        alt={project.title}
                        className="w-full h-64 lg:h-full object-fit"
                      />
                    </div>
                    <div className="p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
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
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
