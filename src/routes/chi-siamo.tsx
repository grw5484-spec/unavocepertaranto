import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Ear, Mail, MessagesSquare, Search } from "lucide-react";

import { PageIntro, Wave } from "@/components/Editorial";
import { Button } from "@/components/ui/button";
import { images } from "@/lib/content";
import { editorialHead } from "@/lib/seo";

export const Route = createFileRoute("/chi-siamo")({
  head: () =>
    editorialHead(
      "Chi siamo | Una Voce per Taranto",
      "Un progetto editoriale indipendente per dare voce alle storie, ai problemi e alle possibilità di Taranto.",
    ),
  component: AboutPage,
});

const values = [
  {
    title: "Ascoltare",
    text: "Partiamo dalle persone e dai luoghi, dando spazio a esperienze e punti di vista differenti.",
    icon: Ear,
  },
  {
    title: "Approfondire",
    text: "Andiamo oltre i titoli, rendendo i temi complessi più leggibili senza ridurli a slogan.",
    icon: Search,
  },
  {
    title: "Mettere in relazione",
    text: "Creiamo occasioni di confronto tra cittadini, competenze, realtà e istituzioni del territorio.",
    icon: MessagesSquare,
  },
];

function AboutPage() {
  return (
    <main>
      <PageIntro
        kicker="Chi siamo"
        title="Un progetto indipendente per la città."
        description="Una Voce per Taranto è uno spazio editoriale dedicato alle storie, ai problemi e alle possibilità della città. Un podcast e un magazine per informare, capire e costruire un confronto aperto sul presente e sul futuro."
      />
      <section className="content-shell grid items-center gap-9 pb-16 sm:pb-20 lg:grid-cols-2 lg:gap-14">
        <img
          src={images.sunset.src}
          alt={images.sunset.alt}
          width={images.sunset.width}
          height={images.sunset.height}
          fetchPriority="high"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl shadow-foreground/10"
        />
        <div>
          <span className="section-kicker">La nostra idea</span>
          <h2 className="mt-5 text-3xl sm:text-4xl">Dare voce non significa parlare più forte.</h2>
          <p className="mt-5 leading-8 text-muted-foreground">
            Significa ascoltare meglio, porre domande pertinenti e restituire alle persone un
            racconto nel quale possano riconoscersi. Vogliamo osservare Taranto nella sua
            complessità, senza nascondere le difficoltà e senza lasciare in ombra le energie già
            presenti.
          </p>
          <p className="mt-4 leading-8 text-muted-foreground">
            Il podcast crea spazio per il dialogo; gli articoli permettono di fermarsi, verificare e
            approfondire. Sono due modi complementari di costruire conoscenza condivisa.
          </p>
        </div>
      </section>
      <section className="content-shell pb-16 sm:pb-20" aria-labelledby="our-values">
        <span className="section-kicker">Come lavoriamo</span>
        <h2 id="our-values" className="mt-5 text-3xl sm:text-4xl">
          Tre gesti, un solo obiettivo.
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <article
                key={value.title}
                className="rounded-3xl border border-border bg-card p-7 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <Icon className="size-7 text-primary" aria-hidden="true" />
                  <span className="font-display text-3xl font-extrabold text-muted">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-7 text-2xl">{value.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{value.text}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="content-shell pb-16 sm:pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-muted p-7 sm:p-12">
          <Wave className="absolute bottom-0 right-0 h-full w-[60%] text-primary opacity-10" />
          <div className="relative max-w-2xl">
            <Mail className="size-8 text-primary" aria-hidden="true" />
            <h2 className="mt-5 text-3xl sm:text-4xl">Parliamone insieme.</h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Per una segnalazione, una proposta editoriale o una collaborazione, scrivi
              direttamente alla redazione.
            </p>
            <Button asChild className="mt-7 h-12 rounded-full px-6 font-semibold">
              <a href="mailto:info@unavocepertaranto.it?subject=Contatto%20dal%20sito">
                info@unavocepertaranto.it <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
