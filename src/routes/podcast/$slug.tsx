import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Headphones, Play } from "lucide-react";

import { ArticleCard, EpisodeCard } from "@/components/Editorial";
import { ContentError, ContentNotFound } from "@/components/RouteStates";
import { Button } from "@/components/ui/button";
import { episodes, getArticle, getEpisode } from "@/lib/content";
import { editorialHead } from "@/lib/seo";

export const Route = createFileRoute("/podcast/$slug")({
  loader: ({ params }) => {
    const episode = getEpisode(params.slug);
    if (!episode) throw notFound();
    return episode;
  },
  head: ({ loaderData }) =>
    editorialHead(
      loaderData
        ? `${loaderData.title} | Podcast Una Voce per Taranto`
        : "Episodio | Una Voce per Taranto",
      loaderData?.excerpt ?? "Scopri le conversazioni del podcast Una Voce per Taranto.",
    ),
  component: EpisodePage,
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
});

function EpisodePage() {
  const episode = Route.useLoaderData();
  const relatedArticle = getArticle(episode.relatedArticleSlug)!;
  const otherEpisodes = episodes.filter((item) => item.slug !== episode.slug).slice(0, 2);

  return (
    <main>
      <article>
        <header className="content-shell grid items-center gap-9 pb-14 pt-8 sm:pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-20">
          <div className="page-enter">
            <Link to="/podcast" className="editorial-link mb-8">
              <ArrowLeft className="size-4" aria-hidden="true" /> Tutti gli episodi
            </Link>
            <div className="flex items-center gap-3 text-sm font-semibold text-primary">
              <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1.5">
                <Play className="size-3.5 fill-current" aria-hidden="true" /> Episodio{" "}
                {episode.number}
              </span>
              <span>{episode.format}</span>
            </div>
            <h1 className="mt-6 text-balance text-4xl sm:text-5xl lg:text-6xl">{episode.title}</h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">{episode.excerpt}</p>
          </div>
          <img
            src={episode.image.src}
            alt={episode.image.alt}
            width={episode.image.width}
            height={episode.image.height}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl shadow-foreground/10"
          />
        </header>
        <div className="content-shell grid gap-12 pb-16 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20 lg:pb-24">
          <div>
            <span className="section-kicker">In questa puntata</span>
            <p className="mt-7 text-xl leading-9 text-foreground/90">{episode.introduction}</p>
            <div className="mt-10 space-y-8">
              {episode.topics.map((topic, index) => (
                <section
                  key={topic.title}
                  className="grid gap-3 border-t border-border pt-7 sm:grid-cols-[3rem_1fr]"
                >
                  <span className="font-display text-2xl font-extrabold text-primary">
                    0{index + 1}
                  </span>
                  <div>
                    <h2 className="text-2xl">{topic.title}</h2>
                    <p className="mt-3 leading-7 text-muted-foreground">{topic.text}</p>
                  </div>
                </section>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-2xl bg-muted p-6 lg:sticky lg:top-8">
            <Headphones className="size-8 text-primary" aria-hidden="true" />
            <h2 className="mt-5 text-xl">Continua ad ascoltare</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Esplora le altre conversazioni e gli approfondimenti collegati.
            </p>
            <Button asChild className="mt-6 h-11 w-full rounded-full px-4 font-semibold">
              <Link to="/podcast">
                Tutti gli episodi <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </aside>
        </div>
      </article>
      <section className="content-shell pb-16 sm:pb-20" aria-labelledby="related-reading">
        <span className="section-kicker">Approfondisci</span>
        <h2 id="related-reading" className="mb-7 mt-5 text-3xl">
          La storia collegata
        </h2>
        <div className="max-w-md">
          <ArticleCard article={relatedArticle} />
        </div>
      </section>
      <section className="content-shell pb-16 sm:pb-20" aria-labelledby="other-episodes">
        <h2 id="other-episodes" className="mb-7 text-3xl">
          Altre conversazioni
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {otherEpisodes.map((item) => (
            <EpisodeCard key={item.slug} episode={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
