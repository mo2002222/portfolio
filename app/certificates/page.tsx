import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mernCertificates, aiCertificates } from "@/lib/certificates";

export default function CertificatesPage() {
  return (
    <main className="py-20 px-4 container mx-auto max-w-6xl">
      <h1 className="text-4xl font-bold mb-8">Certificates</h1>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Web / MERN Certificates</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {mernCertificates.map((c, idx) => ( 
            <Card key={idx} className="overflow-hidden">
              <CardHeader>
                <CardTitle>{c.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-2">
                  {c.issuer} {c.date ? `• ${c.date}` : null}
                </p>
                {c.link && (
                  <Button asChild>
                    <a href={c.link}>View Certificate</a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">
          AI (ML, NLP) Certificates
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {aiCertificates.map((c, idx) => (
            <Card key={idx} className="overflow-hidden">
              <CardHeader>
                <CardTitle>{c.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-2">
                  {c.issuer} {c.date ? `• ${c.date}` : null}
                </p>
                {c.link && (
                  <Button asChild>
                    <a href={c.link}>View Certificate</a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
