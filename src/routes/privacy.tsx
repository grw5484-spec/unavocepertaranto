import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/Editorial";
import { editorialHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    editorialHead(
      "Privacy Policy | Una Voce per Taranto",
      "Informazioni sul trattamento dei dati personali nel sito Una Voce per Taranto.",
    ),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main>
      <PageIntro
        kicker="Informazioni"
        title="Privacy Policy"
        description="Questa pagina spiega quali dati possono essere trattati quando visiti il sito o scegli di contattare la redazione."
      />
      <div className="content-shell max-w-3xl space-y-10 pb-20 text-foreground/85">
        <section>
          <h2 className="text-2xl">Dati di navigazione</h2>
          <p className="mt-4 leading-8">
            I sistemi necessari al funzionamento e alla sicurezza del sito possono trattare dati
            tecnici come indirizzo IP, tipo di browser, pagine richieste, data e ora della
            richiesta. Queste informazioni servono a erogare il servizio, prevenire abusi e
            diagnosticare problemi tecnici.
          </p>
        </section>
        <section>
          <h2 className="text-2xl">Contatti e newsletter</h2>
          <p className="mt-4 leading-8">
            Quando scegli di scrivere a info@unavocepertaranto.it, il messaggio viene composto
            attraverso il tuo programma di posta. L’indirizzo email e le informazioni che decidi di
            includere saranno utilizzati per rispondere alla richiesta. Il pulsante della newsletter
            apre un messaggio email: questo sito non raccoglie direttamente un elenco di iscritti.
          </p>
        </section>
        <section>
          <h2 className="text-2xl">Contenuti e servizi esterni</h2>
          <p className="mt-4 leading-8">
            Il sito utilizza caratteri forniti da Google Fonts, che possono comportare una
            connessione tecnica ai server del fornitore. Le immagini e gli altri contenuti
            multimediali sono distribuiti attraverso l’infrastruttura che ospita il sito.
          </p>
        </section>
        <section>
          <h2 className="text-2xl">Conservazione e diritti</h2>
          <p className="mt-4 leading-8">
            Le informazioni inviate spontaneamente sono conservate per il tempo necessario a gestire
            la richiesta e gli eventuali adempimenti collegati. Puoi chiedere informazioni, accesso,
            rettifica o cancellazione dei dati che hai comunicato scrivendo alla redazione.
          </p>
        </section>
        <section className="rounded-2xl bg-muted p-6">
          <h2 className="text-2xl">Contatti</h2>
          <p className="mt-4 leading-8">
            Per ogni richiesta relativa alla privacy puoi scrivere a{" "}
            <a
              className="font-semibold text-primary underline"
              href="mailto:info@unavocepertaranto.it?subject=Richiesta%20privacy"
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
