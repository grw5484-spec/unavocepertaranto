import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Leaf, Route as RouteIcon, Users } from "lucide-react";

import { EditorialCta, PageIntro } from "@/components/Editorial";
import { articles, images } from "@/lib/content";
import { editorialHead } from "@/lib/seo";

export const Route = createFileRoute("/territorio")({
  head: () =>
    editorialHead(
      "Territorio | Una Voce per Taranto",
      "Ambiente, quartieri, persone e mobilità: un percorso tra i temi che trasformano Taranto e il suo territorio.",
    ),
  component: TerritoryPage,
});

const themes = [
  {
    title: "Mare e ambiente",
    text: "Il paesaggio d’acqua come bene comune da conoscere, tutelare e vivere.",
    slug: "il-mare-di-taranto-problema-o-opportunita",
    icon: Leaf,
  },
  {
    title: "Quartieri e patrimonio",
    text: "I luoghi della città tra memoria, qualità dell’abitare e nuove possibilità.",
    slug: "il-centro-storico-come-spazio-da-abitare",
    icon: Building2,
  },
  {
    title: "Persone e comunità",
    text: "Esperienze e relazioni che costruiscono ogni giorno il capitale sociale del territorio.",
    slug: "restare-o-andare-via-i-giovani-a-taranto",
    icon: Users,
  },
  {
    title: "Distanze e mobilità",
    text: "Collegamenti, accessibilità e spazi pubblici per una città più vicina a tutti.",
    slug: "muoversi-in-citta-e-ricucire-le-distanze",
    icon: RouteIcon,
  },
];

function TerritoryPage() {
  const featured = articles[5]!;
  return (
    <main>
      <PageIntro
        kicker="Territorio"
        title="Uno sguardo vicino ai luoghi."
        description="Il territorio non è soltanto una mappa: è l’insieme di ambienti, relazioni e percorsi che determinano la qualità della vita. Lo raccontiamo partendo dai temi che attraversano quartieri e comunità."
      />
      <section className="content-shell pb-16 sm:pb-20" aria-labelledby="territory-themes">
        <h2 id="territory-themes" className="sr-only">
          I temi del territorio
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {themes.map((theme) => {
            const Icon = theme.icon;
            return (
              <Link
                key={theme.slug}
                to="/approfondimenti/$slug"
                params={{ slug: theme.slug }}
                className="group rounded-3xl border border-border bg-card p-7 shadow-xs transition hover:-translate-y-1 hover:shadow-lg sm:p-9"
              >
                <div className="flex items-start justify-between gap-5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-muted text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <ArrowRight
                    className="size-5 text-primary transition group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-7 text-2xl">{theme.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{theme.text}</p>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="content-shell pb-16 sm:pb-20">
        <div className="grid overflow-hidden rounded-3xl bg-foreground text-background lg:grid-cols-2">
          <img
            src={images.skyline.src}
            alt={images.skyline.alt}
            width={images.skyline.width}
            height={images.skyline.height}
            loading="lazy"
            className="h-64 w-full object-cover opacity-90 lg:h-full"
          />
          <div className="p-7 sm:p-10">
            <span className="section-kicker text-secondary">Osservare per capire</span>
            <h2 className="mt-5 text-3xl">{featured.title}</h2>
            <p className="mt-4 leading-7 text-background/75">{featured.excerpt}</p>
            <Link
              to="/approfondimenti/$slug"
              params={{ slug: featured.slug }}
              className="mt-6 inline-flex items-center gap-2 border-b border-secondary pb-1 font-semibold text-secondary"
            >
              Leggi l’approfondimento <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <EditorialCta
        title="Il territorio si racconta insieme."
        text="Conosci un progetto o un luogo che merita attenzione? Scopri come condividere la tua esperienza con la redazione."
        linkTo="/chi-siamo"
        linkLabel="Conosci il progetto"
      />
    </main>
  );
}
