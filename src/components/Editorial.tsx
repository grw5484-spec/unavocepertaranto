import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock3, Mail, Play } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { getReadingTime, images, type Article, type Episode } from "@/lib/content";

export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 110"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeWidth="7" d="M0 100C120 90 190 20 400 0" />
      <path strokeWidth="4" d="M0 94C120 76 190 30 400 22" />
      <path strokeWidth="2" d="M0 88C120 62 190 40 400 44" />
    </svg>
  );
}

export function PageIntro({
  kicker,
  title,
  description,
  children,
}: {
  kicker: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="content-shell relative overflow-hidden pb-10 pt-12 sm:pb-14 sm:pt-16 lg:pb-20 lg:pt-20">
      <Wave className="pointer-events-none absolute right-0 top-8 -z-10 h-28 w-[55%] text-primary opacity-15" />
      <div className="max-w-3xl page-enter">
        <span className="section-kicker">{kicker}</span>
        <h1 className="mt-5 text-balance text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          {description}
        </p>
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
    </section>
  );
}

export function ArticleCard({ article, eager = false }: { article: Article; eager?: boolean }) {
  return (
    <article className="group h-full overflow-hidden rounded-2xl border border-border bg-card p-2.5 shadow-xs transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <Link
        to="/approfondimenti/$slug"
        params={{ slug: article.slug }}
        className="flex h-full flex-col rounded-xl focus-visible:outline-hidden"
        aria-label={`Leggi: ${article.title}`}
      >
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={article.image.src}
            alt={article.image.alt}
            width={article.image.width}
            height={article.image.height}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 rounded-lg bg-background px-3 py-1 text-xs font-semibold text-primary shadow-xs">
            {article.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col px-2 pb-3 pt-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock3 className="size-3.5" aria-hidden="true" />
            {getReadingTime(article)} min di lettura
          </div>
          <h2 className="text-xl leading-tight">{article.title}</h2>
          <p className="mb-5 mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {article.excerpt}
          </p>
          <span className="editorial-link mt-auto">
            Leggi l’articolo <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function EpisodeCard({ episode, eager = false }: { episode: Episode; eager?: boolean }) {
  return (
    <article className="group h-full overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <Link
        to="/podcast/$slug"
        params={{ slug: episode.slug }}
        className="flex h-full flex-col rounded-xl focus-visible:outline-hidden"
        aria-label={`Scopri l’episodio ${episode.number}: ${episode.title}`}
      >
        <div className="relative overflow-hidden">
          <img
            src={episode.image.src}
            alt={episode.image.alt}
            width={episode.image.width}
            height={episode.image.height}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            <Play className="size-3.5 fill-current" aria-hidden="true" /> Episodio {episode.number}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {episode.format}
          </p>
          <h2 className="mt-2 text-2xl">{episode.title}</h2>
          <p className="mb-5 mt-3 text-sm leading-6 text-muted-foreground">{episode.excerpt}</p>
          <span className="editorial-link mt-auto">
            Scopri l’episodio <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function NewsletterBanner() {
  return (
    <section className="content-shell pb-16 sm:pb-20" aria-labelledby="newsletter-title">
      <div className="flex flex-col items-start gap-5 rounded-2xl bg-muted p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-8">
        <Mail className="hidden size-12 shrink-0 text-primary lg:block" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <h2 id="newsletter-title" className="text-2xl">
            Resta aggiornato
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Ricevi le ultime storie, gli episodi del podcast e gli approfondimenti su Taranto.
          </p>
        </div>
        <Button asChild className="h-12 rounded-full px-6 font-semibold">
          <a href="mailto:info@unavocepertaranto.it?subject=Iscrizione%20newsletter">
            Iscriviti alla newsletter <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </div>
    </section>
  );
}

export function EditorialCta({
  title,
  text,
  linkTo,
  linkLabel,
}: {
  title: string;
  text: string;
  linkTo: "/podcast" | "/approfondimenti" | "/chi-siamo" | "/territorio";
  linkLabel: string;
}) {
  return (
    <section className="content-shell pb-16 sm:pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12">
        <Wave className="absolute -right-4 bottom-0 h-full w-1/2 text-primary-foreground opacity-15" />
        <div className="relative max-w-2xl">
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-4 leading-7 text-primary-foreground/85">{text}</p>
          <Button asChild variant="secondary" className="mt-7 h-12 rounded-full px-6 font-semibold">
            <Link to={linkTo}>
              {linkLabel} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Logo({ className = "size-14" }: { className?: string }) {
  return (
    <img
      src={images.logo.src}
      alt={images.logo.alt}
      width={images.logo.width}
      height={images.logo.height}
      className={`${className} shrink-0 rounded-full object-cover`}
    />
  );
}
