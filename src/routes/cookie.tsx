import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/Editorial";
import { editorialHead } from "@/lib/seo";

export const Route = createFileRoute("/cookie")({
  head: () =>
    editorialHead(
      "Cookie Policy | Una Voce per Taranto",
      "Informazioni sui cookie e sulle tecnologie utilizzate dal sito Una Voce per Taranto.",
    ),
  component: CookiePage,
});

function CookiePage() {
  return (
    <main>
      <PageIntro
        kicker="Informazioni"
        title="Cookie Policy"
        description="Qui trovi una spiegazione semplice delle tecnologie che possono essere utilizzate durante la navigazione."
      />
      <div className="content-shell max-w-3xl space-y-10 pb-20 text-foreground/85">
        <section>
          <h2 className="text-2xl">Che cosa sono i cookie</h2>
          <p className="mt-4 leading-8">
            I cookie sono piccoli file di testo che un sito può salvare sul dispositivo del
            visitatore. Tecnologie simili possono svolgere funzioni tecniche, ricordare preferenze
            o, in altri contesti, raccogliere informazioni statistiche e pubblicitarie.
          </p>
        </section>
        <section>
          <h2 className="text-2xl">Cookie e tecnologie su questo sito</h2>
          <p className="mt-4 leading-8">
            Il sito non include strumenti di profilazione pubblicitaria o sistemi di analytics
            installati dalla redazione. Possono essere utilizzate soltanto tecnologie necessarie a
            fornire le pagine, mantenere la sicurezza e ricordare preferenze essenziali. Non è
            quindi richiesto un banner per il consenso a cookie non tecnici.
          </p>
        </section>
        <section>
          <h2 className="text-2xl">Gestione dal browser</h2>
          <p className="mt-4 leading-8">
            Puoi controllare o eliminare i cookie dalle impostazioni del tuo browser. La
            disattivazione delle tecnologie strettamente necessarie potrebbe però compromettere
            alcune funzioni del sito.
          </p>
        </section>
        <section>
          <h2 className="text-2xl">Aggiornamenti e contatti</h2>
          <p className="mt-4 leading-8">
            Se in futuro saranno introdotti nuovi servizi che utilizzano cookie non tecnici, questa
            informativa e le eventuali scelte di consenso saranno aggiornate prima della loro
            attivazione. Per domande puoi scrivere a{" "}
            <a
              className="font-semibold text-primary underline"
              href="mailto:info@unavocepertaranto.it?subject=Informazioni%20cookie"
            >
              info@unavocepertaranto.it
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
