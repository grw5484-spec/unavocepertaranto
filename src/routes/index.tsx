import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";

import { ArticleCard, NewsletterBanner, Wave } from "@/components/Editorial";
import { HeroMedia } from "@/components/HeroMedia";
import { Button } from "@/components/ui/button";
import { articles, episodes, images } from "@/lib/content";
import { editorialHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    editorialHead(
      "Una Voce per Taranto | Podcast, storie e approfondimenti",
      "Le storie, i problemi e le possibilità di Taranto: ascolta il podcast e leggi reportage, interviste e approfondimenti dal territorio.",
    ),
  component: HomePage,
});

function HomePage() {
  const featuredEpisode = episodes[0]!;
  return (
    <main>
      <section className="content-shell grid items-center gap-9 pb-14 pt-8 sm:pb-20 sm:pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:pb-24 lg:pt-14">
        <div className="page-enter">
          <span className="section-kicker">Una Voce per Taranto</span>
          <h1 className="mt-6 text-balance text-[2.75rem] leading-[0.98] sm:text-6xl lg:text-[3.65rem]">
            Una città ha
            <br />
            tante storie.
          </h1>
          <h2 className="mt-5 text-balance text-2xl leading-tight sm:text-3xl">
            Noi vogliamo dare loro voce.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
            Informazione, approfondimento e confronto
            <br className="hidden sm:block" /> per capire Taranto, oggi e domani.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild className="h-12 rounded-full px-6 font-semibold">
              <Link to="/podcast">
                <Play className="fill-current" aria-hidden="true" /> Ascolta il podcast{" "}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="secondary" className="h-12 rounded-full px-6 font-semibold">
              <Link to="/approfondimenti">
                Scopri di più <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
        <HeroMedia />
      </section>

      <section className="content-shell pb-16 sm:pb-20" aria-labelledby="featured-title">
        <Link
          to="/podcast/$slug"
          params={{ slug: featuredEpisode.slug }}
          className="group grid overflow-hidden rounded-3xl bg-muted transition hover:shadow-lg lg:grid-cols-[0.85fr_1.15fr]"
        >
          <div className="flex flex-col items-start justify-center p-7 sm:p-10">
            <span className="section-kicker">In evidenza</span>
            <h2 id="featured-title" className="mt-5 text-3xl sm:text-4xl">
              Il futuro di Taranto:
              <br className="hidden sm:block" /> idee, persone, progetti
            </h2>
            <p className="mt-4 text-muted-foreground">
              Un confronto per immaginare insieme la città di domani.
            </p>
            <span className="editorial-link mt-6">
              Guarda l’episodio{" "}
              <ArrowRight
                className="size-4 transition group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
          <img
            src={images.microphone.src}
            alt={images.microphone.alt}
            width={images.microphone.width}
            height={images.microphone.height}
            loading="lazy"
            className="h-full max-h-80 w-full object-cover lg:max-h-none"
          />
        </Link>
      </section>

      <section className="content-shell pb-16 sm:pb-20" aria-labelledby="stories-title">
        <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="section-kicker">Dal magazine</span>
            <h2 id="stories-title" className="mt-5 text-4xl sm:text-5xl">
              Le nostre storie
            </h2>
            <p className="mt-3 text-muted-foreground">
              Approfondimenti, reportage e racconti dal territorio.
            </p>
          </div>
          <Button asChild variant="secondary" className="h-11 rounded-full px-5 font-semibold">
            <Link to="/approfondimenti">
              Esplora tutti i contenuti <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section className="content-shell pb-16 sm:pb-20">
        <div className="relative grid overflow-hidden rounded-3xl bg-muted lg:grid-cols-2">
          <div className="relative z-10 max-w-xl p-7 sm:p-10">
            <span className="section-kicker">Il podcast</span>
            <h2 className="mt-5 text-3xl sm:text-4xl">Una voce, un confronto.</h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Conversazioni, idee e prospettive con ospiti del territorio.
            </p>
            <Button asChild className="mt-7 h-12 rounded-full px-6 font-semibold">
              <Link to="/podcast">
                <Play className="fill-current" aria-hidden="true" /> Ascolta gli episodi{" "}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <img
            src={images.studio.src}
            alt={images.studio.alt}
            width={images.studio.width}
            height={images.studio.height}
            loading="lazy"
            className="h-64 w-full object-cover sm:h-72 lg:h-full"
          />
          <Wave className="pointer-events-none absolute bottom-0 left-0 hidden h-32 w-1/2 text-primary opacity-10 lg:block" />
        </div>
      </section>
      <NewsletterBanner />
    </main>
  );
}
