import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mernProjects, aiProjects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main className="py-20 px-4 container mx-auto max-w-6xl">
      <h1 className="text-4xl font-bold mb-8">Projects</h1>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">MERN Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {mernProjects.map((p, idx) => (
            <Card key={idx} className="overflow-hidden">
              <CardHeader>
                <CardTitle>{p.title}</CardTitle> 
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-sm px-2 py-1 bg-muted/20 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  {p.github && (
                    <Button asChild variant="outline">
                      <a href={p.github}>Code</a>
                    </Button>
                  )}
                  {p.live && (
                    <Button asChild>
                      <a href={p.live}>Live</a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">AI Projects (ML, NLP)</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {aiProjects.map((p, idx) => (
            <Card key={idx} className="overflow-hidden">
              <CardHeader>
                <CardTitle>{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-sm px-2 py-1 bg-muted/20 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  {p.github && (
                    <Button asChild variant="outline">
                      <a href={p.github}>Code</a>
                    </Button>
                  )}
                  {p.live && (
                    <Button asChild>
                      <a href={p.live}>Live</a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
