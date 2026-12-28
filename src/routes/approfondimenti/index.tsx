import { createFileRoute } from "@tanstack/react-router";

import { ArticleCard, NewsletterBanner, PageIntro } from "@/components/Editorial";
import { articles } from "@/lib/content";
import { editorialHead } from "@/lib/seo";

export const Route = createFileRoute("/approfondimenti/")({
  head: () =>
    editorialHead(
      "Magazine e approfondimenti | Una Voce per Taranto",
      "Articoli, reportage e analisi su ambiente, giovani, cultura, lavoro e vita urbana a Taranto.",
    ),
  component: MagazinePage,
});

function MagazinePage() {
  return (
    <main>
      <PageIntro
        kicker="Il magazine"
        title="Capire la città, una storia alla volta."
        description="Approfondimenti, reportage e racconti per osservare Taranto da vicino. Uno spazio per informarsi con calma, conoscere esperienze diverse e seguire le trasformazioni del territorio."
      />
      <section className="content-shell pb-16 sm:pb-20" aria-label="Tutti gli articoli">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <ArticleCard key={article.slug} article={article} eager={index === 0} />
          ))}
        </div>
      </section>
      <NewsletterBanner />
    </main>
  );
}
