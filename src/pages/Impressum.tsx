import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { content } from "@/lib/content";

const Impressum = () => {
  const email = content.impressum.contact.email;
  const mailtoLink = `mailto:${email}`;

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <section className="py-20 px-4 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl font-bold">{content.impressum.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">{content.impressum.company.name}</h2>
                  <p className="text-muted-foreground whitespace-pre-line">
                    {content.impressum.company.management}
                  </p>
                </div>

                {content.impressum.sections.map((section) => (
                  <div key={section.title}>
                    <h3 className="text-lg font-semibold mb-3">{section.title}</h3>
                    <p className="text-muted-foreground whitespace-pre-line">{section.content}</p>
                  </div>
                ))}

                <div>
                  <h3 className="text-lg font-semibold mb-3">{content.impressum.contact.title}</h3>
                  <p className="text-muted-foreground">
                    E-Mail: <a href={mailtoLink} className="text-primary hover:underline">
                      {email}
                    </a>
                    <br />
                    Telefon: <a href={`tel:${content.impressum.contact.phoneLink}`} className="text-primary hover:underline">
                      {content.impressum.contact.phone}
                    </a> {content.impressum.contact.phoneNote}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">{content.impressum.links.title}</h3>
                  <p className="text-muted-foreground">
                    {content.impressum.links.content}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Impressum;
