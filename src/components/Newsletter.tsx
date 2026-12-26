import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { content } from "@/lib/content";

// Das Formular kommt von beehiiv (USA) und wird deshalb erst nach einem Klick geladen.
const Newsletter = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="py-20 px-4 lg:px-8 text-center">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{content.newsletter.title}</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          {content.newsletter.subtitle}
        </p>
        {loaded ? (
          <div className="flex justify-center">
            <iframe
              src="https://subscribe-forms.beehiiv.com/75273fb5-cc5d-493f-987c-b42ee6378c1f"
              title={content.newsletter.title}
              data-test-id="beehiiv-embed"
              scrolling="no"
              style={{
                width: '400px',
                height: '47px',
                margin: '0',
                borderRadius: '7px',
                backgroundColor: 'transparent',
                boxShadow: '0 0 #0000',
                maxWidth: '100%'
              }}
            />
          </div>
        ) : (
          <div className="max-w-xl mx-auto">
            <Button size="lg" className="bg-primary hover:bg-accent transition-colors" onClick={() => setLoaded(true)}>
              {content.newsletter.loadButton}
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              {content.newsletter.loadNote}{" "}
              <Link to="/datenschutz" className="text-primary hover:underline">
                {content.newsletter.privacyLink}
              </Link>
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Newsletter;
