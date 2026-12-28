import { createFileRoute } from "@tanstack/react-router";

import { EpisodeCard, NewsletterBanner, PageIntro } from "@/components/Editorial";
import { episodes } from "@/lib/content";
import { editorialHead } from "@/lib/seo";

export const Route = createFileRoute("/podcast/")({
  head: () =>
    editorialHead(
      "Podcast | Una Voce per Taranto",
      "Conversazioni, idee e prospettive con le voci del territorio: scopri tutti gli episodi del podcast Una Voce per Taranto.",
    ),
  component: PodcastPage,
});

function PodcastPage() {
  return (
    <main>
      <PageIntro
        kicker="Il podcast"
        title="Una voce, un confronto."
        description="Conversazioni per capire la città attraverso le esperienze, le competenze e le idee di chi la vive. Ogni episodio è un invito ad ascoltare e a mettere in relazione punti di vista diversi."
      />
      <section className="content-shell pb-16 sm:pb-20" aria-label="Tutti gli episodi">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {episodes.map((episode, index) => (
            <EpisodeCard key={episode.slug} episode={episode} eager={index === 0} />
          ))}
        </div>
      </section>
      <NewsletterBanner />
    </main>
  );
}
