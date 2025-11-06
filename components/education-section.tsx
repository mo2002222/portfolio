import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, Award } from "lucide-react";

export function EducationSection() {
  return (
    <section id="education" className="py-20 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Education
            </h2>
            <p className="text-xl text-muted-foreground">
              Academic foundation in computer science and technology
            </p>
          </div>

          <Card className="border-2 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl text-foreground">
                    Bachelor of Computer Science
                  </CardTitle>
                  <p className="text-lg text-muted-foreground">
                    Hihger institute of Engineering and information technology
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span className="font-semibold">Graduation Year:</span>
                    <Badge className="font-semibold">2025</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <span className="font-semibold">Grade:</span>
                    <Badge className="font-semibold">Excellent</Badge>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Specialization:
                    </h4>
                    <p className="text-muted-foreground">
                      Software Engineering, Web Development, Artificial
                      Intelligence(ML,NLP)
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Key Coursework:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Data Structures</Badge>
                      <Badge variant="outline">Algorithms</Badge>
                      <Badge variant="outline">Machine Learning</Badge>
                      <Badge variant="outline">Web Development</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
