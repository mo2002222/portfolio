"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Award } from "lucide-react";
import { mernCertificates, aiCertificates } from "../lib/certificates";

export function CertificationsSection() {
  const [showAllMern, setShowAllMern] = useState(false);
  const [showAllAI, setShowAllAI] = useState(false);

  const mernToShow = showAllMern
    ? mernCertificates
    : mernCertificates.slice(0, 4);
  const aiToShow = showAllAI ? aiCertificates : aiCertificates.slice(0, 4);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Certifications
            </h2>
            <p className="text-xl text-muted-foreground">
              Professional credentials and continuous learning achievements
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {/* MERN Certifications */}
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#673AB7]">
                MERN Certifications
              </h3>
              <div className="space-y-4">
                {mernToShow.map((cert, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 fade-up"
                    style={{ animationDelay: `${index * 0.07}s` }}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start gap-4">
                        <img
                          src={cert.image || "/placeholder.svg"}
                          alt={`${cert.issuer} logo`}
                          className="w-16 h-16 rounded-lg border"
                        />
                        <div className="flex-1">
                          <CardTitle className="text-lg text-foreground group-hover:text-primary transition-colors">
                            {cert.title}
                          </CardTitle>
                          <p className="text-muted-foreground">{cert.issuer}</p>
                        </div>
                        <Award className="h-5 w-5 text-primary" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">Issued:</span>
                            <Badge variant="secondary">{cert.date}</Badge>
                          </div>
                        </div>
                        {cert.link && (
                          <Button
                            className="cursor-pointer"
                            variant="ghost"
                            size="sm"
                            asChild
                          >
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {mernCertificates.length > 4 && (
                  <div className="flex justify-center mt-2">
                    <Button
                      size="sm"
                      className="px-4 py-2 font-semibold"
                      onClick={() => setShowAllMern((v) => !v)}
                    >
                      {showAllMern ? "Show Less" : "View More"}
                    </Button>
                  </div>
                )}
              </div>
            </div>
            {/* AI Certifications */}
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#673AB7]">
                AI Certifications
              </h3>
              <div className="space-y-4">
                {aiToShow.map((cert, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 fade-up"
                    style={{ animationDelay: `${index * 0.07}s` }}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start gap-4">
                        <img
                          src={cert.image || "/placeholder.svg"}
                          alt={`${cert.issuer} logo`}
                          className="w-16 h-16 rounded-lg border"
                        />
                        <div className="flex-1">
                          <CardTitle className="text-lg text-foreground group-hover:text-primary transition-colors">
                            {cert.title}
                          </CardTitle>
                          <p className="text-muted-foreground">{cert.issuer}</p>
                        </div>
                        <Award className="h-5 w-5 text-primary" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">Issued:</span>
                            <Badge variant="secondary">{cert.date}</Badge>
                          </div>
                        </div>
                        {cert.link && (
                          <Button
                            className="cursor-pointer"
                            variant="ghost"
                            size="sm"
                            asChild
                          >
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {aiCertificates.length > 4 && (
                  <div className="flex justify-center mt-2">
                    <Button
                      size="sm"
                      className="px-4 py-2 font-semibold"
                      onClick={() => setShowAllAI((v) => !v)}
                    >
                      {showAllAI ? "Show Less" : "View More"}
                    </Button>
                  </div>
                )}
              </div>
            </div>
            {/* All certificates button */}
            <div className="flex justify-center mt-5 text-center md:col-span-2">
              <Button
                asChild
                size="lg"
                className="px-8 py-4 text-lg font-semibold text-center"
              >
                <a href="/certificates">All certificates</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
