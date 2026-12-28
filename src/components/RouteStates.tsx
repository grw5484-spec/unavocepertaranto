import { Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, RotateCcw } from "lucide-react";
import type { ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function ContentNotFound() {
  return (
    <main className="content-shell flex min-h-[55vh] flex-col items-start justify-center py-16">
      <span className="section-kicker">Contenuto non trovato</span>
      <h1 className="mt-6 text-4xl sm:text-5xl">Questa storia non è qui.</h1>
      <p className="mt-5 max-w-xl text-muted-foreground">
        Il collegamento potrebbe essere cambiato oppure il contenuto non è più disponibile.
      </p>
      <Button asChild className="mt-8 h-12 rounded-full px-6">
        <Link to="/">
          <ArrowLeft aria-hidden="true" /> Torna alla Home
        </Link>
      </Button>
    </main>
  );
}

export function ContentError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main className="content-shell flex min-h-[55vh] flex-col items-start justify-center py-16">
      <span className="section-kicker">Qualcosa non ha funzionato</span>
      <h1 className="mt-6 text-4xl sm:text-5xl">La pagina non si è caricata.</h1>
      <p className="mt-5 max-w-xl text-muted-foreground">
        Puoi riprovare adesso oppure tornare alla pagina iniziale.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button
          className="h-12 rounded-full px-6"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          <RotateCcw aria-hidden="true" /> Riprova
        </Button>
        <Button asChild variant="secondary" className="h-12 rounded-full px-6">
          <Link to="/">Torna alla Home</Link>
        </Button>
      </div>
    </main>
  );
}
