import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";

import { ArticleCard } from "@/components/Editorial";
import { ContentError, ContentNotFound } from "@/components/RouteStates";
import { Button } from "@/components/ui/button";
import { articles, getArticle, getReadingTime } from "@/lib/content";
import { editorialHead } from "@/lib/seo";

export const Route = createFileRoute("/approfondimenti/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) =>
    editorialHead(
      loaderData ? `${loaderData.title} | Una Voce per Taranto` : "Articolo | Una Voce per Taranto",
      loaderData?.excerpt ?? "Leggi gli approfondimenti di Una Voce per Taranto.",
      "article",
    ),
  component: ArticlePage,
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
});

function ArticlePage() {
  const article = Route.useLoaderData();
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <main>
      <article>
        <header className="content-shell max-w-5xl pb-10 pt-8 sm:pt-12">
          <Link to="/approfondimenti" className="editorial-link mb-8">
            <ArrowLeft className="size-4" aria-hidden="true" /> Tutti gli articoli
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-lg bg-muted px-3 py-1 font-semibold text-primary">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Clock3 className="size-4" aria-hidden="true" /> {getReadingTime(article)} min di
              lettura
            </span>
          </div>
          <h1 className="mt-6 text-balance text-4xl sm:text-5xl lg:text-6xl">{article.title}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-muted-foreground">
            {article.excerpt}
          </p>
        </header>
        <div className="content-shell max-w-6xl">
          <img
            src={article.image.src}
            alt={article.image.alt}
            width={article.image.width}
            height={article.image.height}
            fetchPriority="high"
            className="aspect-[16/8] w-full rounded-3xl object-cover shadow-xl shadow-foreground/10"
          />
        </div>
        <div className="content-shell max-w-3xl pb-16 pt-12 sm:pb-20 sm:pt-16">
          <p className="font-display text-2xl font-semibold leading-9 text-foreground/90">
            {article.intro}
          </p>
          {article.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-3xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 60)}
                  className="mt-5 text-[1.05rem] leading-8 text-foreground/85"
                >
                  {paragraph}
                </p>
              ))}
              {section.quote ? (
                <blockquote className="my-9 border-l-4 border-secondary bg-muted px-6 py-6 font-display text-xl font-bold leading-8 text-primary">
                  {section.quote}
                </blockquote>
              ) : null}
            </section>
          ))}
          <footer className="mt-14 border-t border-border pt-8">
            <p className="font-display text-xl font-bold">Hai una prospettiva da condividere?</p>
            <p className="mt-2 text-muted-foreground">
              Scrivici per contribuire al confronto o segnalare una storia.
            </p>
            <Button asChild className="mt-6 h-12 rounded-full px-6 font-semibold">
              <a
                href={`mailto:info@unavocepertaranto.it?subject=${encodeURIComponent(`A proposito di: ${article.title}`)}`}
              >
                Scrivici <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </footer>
        </div>
      </article>
      <section className="content-shell pb-16 sm:pb-20" aria-labelledby="related-articles">
        <span className="section-kicker">Continua a leggere</span>
        <h2 id="related-articles" className="mb-7 mt-5 text-3xl">
          Altre storie dalla città
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {related.map((item) => (
            <ArticleCard key={item.slug} article={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
