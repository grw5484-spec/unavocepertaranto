import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { SiteFooter, SiteHeader } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="content-shell flex min-h-screen flex-col items-start justify-center py-16">
      <span className="section-kicker">Errore 404</span>
      <h1 className="mt-6 text-5xl sm:text-6xl">Pagina non trovata</h1>
      <p className="mt-5 max-w-lg text-muted-foreground">
        La pagina che cerchi non esiste o è stata spostata.
      </p>
      <Button asChild className="mt-8 h-12 rounded-full px-6">
        <Link to="/">Torna alla Home</Link>
      </Button>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="content-shell flex min-h-screen flex-col items-start justify-center py-16">
      <span className="section-kicker">Errore di caricamento</span>
      <h1 className="mt-6 text-4xl sm:text-5xl">La pagina non si è caricata.</h1>
      <p className="mt-5 max-w-lg text-muted-foreground">
        Si è verificato un problema. Puoi riprovare o tornare alla Home.
      </p>
      <div className="mt-8 flex gap-3">
        <Button
          className="h-12 rounded-full px-6"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Riprova
        </Button>
        <Button asChild variant="secondary" className="h-12 rounded-full px-6">
          <Link to="/">Torna alla Home</Link>
        </Button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Una Voce per Taranto" },
      {
        name: "description",
        content: "Informazione, approfondimento e confronto per capire Taranto, oggi e domani.",
      },
      { name: "author", content: "Una Voce per Taranto" },
      { property: "og:title", content: "Una Voce per Taranto" },
      {
        property: "og:description",
        content: "Informazione, approfondimento e confronto per capire Taranto, oggi e domani.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="it">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen overflow-x-clip">
        <SiteHeader />
        <Outlet />
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
