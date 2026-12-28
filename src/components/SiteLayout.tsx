import { Link, useRouterState } from "@tanstack/react-router";
import { Instagram, Mail, Menu, Music2, Play, Youtube } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo, Wave } from "@/components/Editorial";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { images, navigation } from "@/lib/content";

function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      to="/"
      className="group flex items-center gap-3 rounded-lg"
      aria-label="Una Voce per Taranto, Home"
    >
      <Logo className="size-14 sm:size-16" />
      <span className="min-w-0">
        <span className="block font-display text-lg font-extrabold leading-[1.05] tracking-tight sm:text-xl">
          Una Voce
          <br />
          per Taranto
        </span>
        <span
          className={`mt-2 hidden text-[0.65rem] leading-4 sm:block ${inverted ? "text-foreground/70" : "text-muted-foreground"}`}
        >
          Le storie, i problemi
          <br />e le possibilità di una città.
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => setHydrated(true), []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      data-hydrated={hydrated ? "true" : undefined}
      className="content-shell relative flex items-center justify-between gap-3 py-4 lg:min-h-32 lg:py-5"
    >
      <Wave className="pointer-events-none absolute right-0 top-8 hidden h-24 w-[38%] text-primary opacity-20 lg:block" />
      <img
        src={images.skyline.src}
        alt=""
        width={images.skyline.width}
        height={images.skyline.height}
        fetchPriority="low"
        className="pointer-events-none absolute right-2 top-2 hidden w-24 mix-blend-multiply lg:block"
      />
      <Brand />
      <nav
        className="relative z-10 hidden items-center gap-5 lg:flex xl:gap-6"
        aria-label="Menu principale"
      >
        {navigation.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.to === "/" }}
            activeProps={{ "aria-current": "page" }}
            className="border-b-2 border-transparent pb-1 text-[0.8rem] font-medium transition-colors hover:border-primary hover:text-primary aria-[current=page]:border-primary aria-[current=page]:font-bold aria-[current=page]:text-primary xl:text-sm"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Button
        asChild
        className="relative z-10 hidden h-11 rounded-full px-5 text-xs font-semibold lg:inline-flex"
      >
        <Link to="/podcast">
          <Play className="fill-current" aria-hidden="true" /> Ascolta il podcast
        </Link>
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="size-11 shrink-0 rounded-full lg:hidden"
            aria-label="Apri il menu"
          >
            <Menu className="size-6" aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent className="w-[88%] max-w-sm border-l-0 bg-foreground p-0 text-background sm:max-w-sm">
          <SheetHeader className="border-b border-background/15 p-6 text-left">
            <SheetTitle className="font-display text-2xl text-background">
              Una Voce per Taranto
            </SheetTitle>
            <SheetDescription className="text-background/70">
              Le storie, i problemi e le possibilità di una città.
            </SheetDescription>
          </SheetHeader>
          <nav className="flex flex-col gap-1 p-5" aria-label="Menu mobile">
            {navigation.map((item) => (
              <SheetClose asChild key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ "aria-current": "page" }}
                  className="rounded-xl px-4 py-3 font-display text-lg font-bold transition-colors hover:bg-background/10 aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground"
                >
                  {item.label}
                </Link>
              </SheetClose>
            ))}
          </nav>
          <div className="px-9 pb-8 text-sm text-background/70">
            <a
              className="inline-flex items-center gap-2 break-all hover:text-background"
              href="mailto:info@unavocepertaranto.it"
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" /> info@unavocepertaranto.it
            </a>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-muted">
      <Wave className="pointer-events-none absolute bottom-0 right-0 h-52 w-[65%] text-primary opacity-10" />
      <div className="content-shell relative grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:gap-8 lg:py-14">
        <Brand inverted />
        <div>
          <h2 className="font-sans text-sm font-bold tracking-normal">Navigazione</h2>
          <nav
            className="mt-4 flex flex-col items-start gap-2 text-sm"
            aria-label="Menu a piè di pagina"
          >
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} className="hover:text-primary hover:underline">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold tracking-normal">Seguici</h2>
          <div
            className="mt-4 flex gap-4 text-primary"
            aria-label="Canali social: YouTube, Instagram, Spotify e TikTok"
          >
            <Youtube className="size-6" aria-hidden="true" />
            <Instagram className="size-6" aria-hidden="true" />
            <Music2 className="size-6" aria-hidden="true" />
            <span className="font-display text-xl font-extrabold leading-6" aria-hidden="true">
              ♪
            </span>
          </div>
          <p className="mt-3 max-w-40 text-xs leading-5 text-muted-foreground">
            Storie e conversazioni, anche fuori dal sito.
          </p>
        </div>
        <div className="min-w-0">
          <h2 className="font-sans text-sm font-bold tracking-normal">Contatti</h2>
          <a
            className="mt-4 inline-flex max-w-full items-center gap-2 break-all text-sm font-medium hover:text-primary"
            href="mailto:info@unavocepertaranto.it"
          >
            <Mail className="size-4 shrink-0" aria-hidden="true" /> info@unavocepertaranto.it
          </a>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            Per segnalazioni, proposte e collaborazioni editoriali.
          </p>
        </div>
      </div>
      <div className="content-shell relative flex flex-col gap-3 border-t border-primary/30 py-5 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <span>© Una Voce per Taranto. Tutti i diritti riservati.</span>
        <span className="flex gap-4">
          <Link to="/privacy" className="hover:text-primary hover:underline">
            Privacy Policy
          </Link>
          <Link to="/cookie" className="hover:text-primary hover:underline">
            Cookie Policy
          </Link>
        </span>
        <span>Un progetto indipendente per la città di Taranto.</span>
      </div>
    </footer>
  );
}
