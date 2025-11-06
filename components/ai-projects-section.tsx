"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Zap, Brain } from "lucide-react";
import { useState } from "react";
import { aiProjects } from "@/lib/projects";

// const aiProjects = [
//   {
//     title: "AI-Powered Chatbot Assistant",
//     description:
//       "Intelligent conversational AI built with natural language processing, context awareness, and multi-turn dialogue capabilities for customer support automation.",
//     image: "/ai-chatbot-interface.jpg",
//     technologies: ["Python", "TensorFlow", "OpenAI API", "FastAPI", "React"],
//     impact:
//       "Reduced customer support response time by 70% and handled 85% of queries automatically",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Computer Vision Image Classifier",
//     description:
//       "Deep learning model for real-time image classification and object detection with custom dataset training and deployment pipeline.",
//     image: "/computer-vision-demo.jpg",
//     technologies: ["PyTorch", "OpenCV", "Docker", "AWS", "Streamlit"],
//     impact: "Achieved 94% accuracy on custom dataset with 50ms inference time",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Predictive Analytics Dashboard",
//     description:
//       "Machine learning platform for business forecasting with automated feature engineering, model selection, and real-time predictions.",
//     image: "/ml-analytics-dashboard.jpg",
//     technologies: ["Scikit-learn", "Pandas", "Plotly", "Flask", "PostgreSQL"],
//     impact:
//       "Improved business forecasting accuracy by 45% for enterprise clients",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Predictive Analytics Dashboard",
//     description:
//       "Machine learning platform for business forecasting with automated feature engineering, model selection, and real-time predictions.",
//     image: "/ml-analytics-dashboard.jpg",
//     technologies: ["Scikit-learn", "Pandas", "Plotly", "Flask", "PostgreSQL"],
//     impact:
//       "Improved business forecasting accuracy by 45% for enterprise clients",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Predictive Analytics Dashboard",
//     description:
//       "Machine learning platform for business forecasting with automated feature engineering, model selection, and real-time predictions.",
//     image: "/ml-analytics-dashboard.jpg",
//     technologies: ["Scikit-learn", "Pandas", "Plotly", "Flask", "PostgreSQL"],
//     impact:
//       "Improved business forecasting accuracy by 45% for enterprise clients",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Predictive Analytics Dashboard",
//     description:
//       "Machine learning platform for business forecasting with automated feature engineering, model selection, and real-time predictions.",
//     image: "/ml-analytics-dashboard.jpg",
//     technologies: ["Scikit-learn", "Pandas", "Plotly", "Flask", "PostgreSQL"],
//     impact:
//       "Improved business forecasting accuracy by 45% for enterprise clients",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Predictive Analytics Dashboard",
//     description:
//       "Machine learning platform for business forecasting with automated feature engineering, model selection, and real-time predictions.",
//     image: "/ml-analytics-dashboard.jpg",
//     technologies: ["Scikit-learn", "Pandas", "Plotly", "Flask", "PostgreSQL"],
//     impact:
//       "Improved business forecasting accuracy by 45% for enterprise clients",
//     github: "#",
//     live: "#",
//   },
// ];

export function AIProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? aiProjects.length : Math.min(4, aiProjects.length);

  return (
    <section id="ai-projects" className="py-20 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Brain className="h-8 w-8 text-primary" />
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                AI Projects
              </h2>
            </div>
            <p className="text-xl text-muted-foreground">
              Innovative AI solutions leveraging machine learning and deep
              learning
            </p>
          </div>

          <div className="space-y-12">
            {aiProjects.slice(0, visible).map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden border-2 border-primary/10 hover:border-primary/30 transition-transform duration-300 hover:shadow-xl hover:scale-[1.01] group"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}
                >
                  <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <img
                        className="w-full h-64 lg:h-full object-fit"
                      src={
                        project.image ||
                        "/placeholder.svg?height=400&width=600&query=AI machine learning interface"
                      }
                      alt={project.title}
                      // className="w-full h-64 lg:h-full object-cover"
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
                          <a href={project.github} target="_blank" className="flex items-center gap-2">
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
                          <a href={project.live} target="_blank" className="flex items-center gap-2">
                            <ExternalLink  className="mr-2 h-4 w-4" />
                            Live Demo
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
            {aiProjects.length > 4 && (
              <div className="flex justify-center gap-4 mt-8">
                <Button
                  onClick={() => setShowAll((s) => !s)}
                  variant="ghost"
                  size="lg"
                  className="px-6 py-3 bg-primary text-white hover:bg-[#6f41be]"
                >
                  {showAll
                    ? "Show less"
                    : `View more (${aiProjects.length - 4})`}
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
