import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";

import { PageIntro, Wave } from "@/components/Editorial";
import { Button } from "@/components/ui/button";
import { articles } from "@/lib/content";
import { editorialHead } from "@/lib/seo";

export const Route = createFileRoute("/storie")({
  head: () =>
    editorialHead(
      "Storie da Taranto | Una Voce per Taranto",
      "Racconti di persone, quartieri e trasformazioni: le storie che aiutano a leggere Taranto attraverso voci ed esperienze diverse.",
    ),
  component: StoriesPage,
});

function StoriesPage() {
  const featured = articles.slice(0, 3);
  return (
    <main>
      <PageIntro
        kicker="Storie"
        title="La città raccontata da chi la vive."
        description="Dietro ogni cambiamento ci sono persone, scelte e percorsi. Queste storie partono dalle esperienze per arrivare alle domande che riguardano tutti, senza semplificazioni e senza luoghi comuni."
      >
        <Button asChild variant="secondary" className="h-12 rounded-full px-6 font-semibold">
          <a href="mailto:info@unavocepertaranto.it?subject=Voglio%20raccontare%20una%20storia">
            <MessageCircle aria-hidden="true" /> Raccontaci la tua storia
          </a>
        </Button>
      </PageIntro>
      <section className="content-shell space-y-7 pb-16 sm:pb-20" aria-label="Storie in evidenza">
        {featured.map((article, index) => (
          <article
            key={article.slug}
            className="group grid overflow-hidden rounded-3xl border border-border bg-card shadow-xs md:grid-cols-2"
          >
            <Link
              to="/approfondimenti/$slug"
              params={{ slug: article.slug }}
              className={`block overflow-hidden ${index % 2 === 1 ? "md:order-2" : ""}`}
            >
              <img
                src={article.image.src}
                alt={article.image.alt}
                width={article.image.width}
                height={article.image.height}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="aspect-[4/3] size-full object-cover transition duration-500 group-hover:scale-[1.025] md:aspect-auto"
              />
            </Link>
            <div className="flex flex-col items-start justify-center p-7 sm:p-10">
              <span className="section-kicker">{article.category}</span>
              <h2 className="mt-5 text-3xl">{article.title}</h2>
              <p className="mt-4 leading-7 text-muted-foreground">{article.excerpt}</p>
              <Button asChild variant="link" className="mt-6 h-auto px-0 font-semibold">
                <Link to="/approfondimenti/$slug" params={{ slug: article.slug }}>
                  Leggi la storia <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </article>
        ))}
      </section>
      <section className="content-shell pb-16 sm:pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-muted p-7 sm:p-12">
          <Wave className="absolute bottom-0 right-0 h-full w-1/2 text-primary opacity-10" />
          <div className="relative max-w-2xl">
            <span className="section-kicker">Ogni voce conta</span>
            <h2 className="mt-5 text-3xl sm:text-4xl">
              Una storia può cominciare da una segnalazione.
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Un’esperienza, un progetto di quartiere o un problema che merita attenzione possono
              diventare il punto di partenza di un racconto condiviso.
            </p>
            <Button asChild className="mt-7 h-12 rounded-full px-6 font-semibold">
              <a href="mailto:info@unavocepertaranto.it?subject=Segnalazione%20dal%20territorio">
                Scrivi alla redazione <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
