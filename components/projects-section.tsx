import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Zap } from "lucide-react";

const projects = [
  {
    title: "AI-Powered E-commerce Platform",
    description:
      "Full-stack MERN application with AI-driven product recommendations, real-time chat support, and advanced analytics dashboard.",
    image: "/modern-ecommerce-dashboard.png",
    technologies: ["React", "Node.js", "MongoDB", "TensorFlow", "Socket.io"],
    impact: "Increased user engagement by 40% and sales conversion by 25%",
    github: "#",
    live: "#",
  },
  {
    title: "Smart Task Management System",
    description:
      "Intelligent project management tool with AI task prioritization, team collaboration features, and predictive analytics.",
    image: "/task-management-interface.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "OpenAI API",
      "Tailwind",
    ],
    impact: "Improved team productivity by 35% across 50+ organizations",
    github: "#",
    live: "#",
  },
  {
    title: "Real-time Data Visualization Dashboard",
    description:
      "Interactive dashboard for IoT data analysis with machine learning insights and real-time monitoring capabilities.",
    image: "/data-visualization-dashboard.png",
    technologies: ["React", "D3.js", "Python", "FastAPI", "Redis"],
    impact: "Reduced data analysis time by 60% for enterprise clients",
    github: "#",
    live: "#",
  },
];

export function ProjectsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Current Impact
            </h2>
            <p className="text-xl text-muted-foreground">
              Recent projects showcasing innovation in web development and AI
            </p>
          </div>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-xl"
              >
                <div
                  className={`grid lg:grid-cols-2 gap-0 ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}
                >
                  <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <CardHeader className="p-0 mb-6">
                      <CardTitle className="text-2xl text-foreground mb-3">
                        {project.title}
                      </CardTitle>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {project.description}
                      </p>
                    </CardHeader>
                    <CardContent className="p-0 space-y-6">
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

                      <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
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
                      </div>

                      <div className="flex gap-4 ">
                        <Button
                          variant="default"
                          size="sm"
                          className="cursor-pointer"
                        >
                          <Github className="mr-2 h-4 w-4" />
                          View Code
                        </Button>
                        <Button
                          className="cursor-pointer"
                          variant="outline"
                          size="sm"
                        >
                          <ExternalLink className="mr-2 h-4 w-4 " />
                          Live Demo
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
