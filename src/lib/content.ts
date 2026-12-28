import logoAsset from "@/assets/logo-una-voce.webp.asset.json";
import skylineAsset from "@/assets/taranto-skyline.webp.asset.json";
import sunsetAsset from "@/assets/taranto-tramonto.webp.asset.json";
import microphoneAsset from "@/assets/podcast-microfono.webp.asset.json";
import sailingAsset from "@/assets/mare-barca-vela.webp.asset.json";
import youthAsset from "@/assets/giovani-taranto.webp.asset.json";
import palaceAsset from "@/assets/palazzo-storico.webp.asset.json";
import studioAsset from "@/assets/podcast-studio.webp.asset.json";

export const images = {
  logo: { src: logoAsset.url, alt: "Logo Una Voce per Taranto", width: 240, height: 242 },
  skyline: { src: skylineAsset.url, alt: "Profilo di Taranto", width: 360, height: 262 },
  sunset: {
    src: sunsetAsset.url,
    alt: "Taranto vecchia vista dal mare al tramonto",
    width: 1100,
    height: 768,
  },
  microphone: {
    src: microphoneAsset.url,
    alt: "Microfono e cuffie per il podcast Una Voce per Taranto",
    width: 1100,
    height: 480,
  },
  sailing: {
    src: sailingAsset.url,
    alt: "Barca a vela nel mare di Taranto",
    width: 420,
    height: 237,
  },
  youth: {
    src: youthAsset.url,
    alt: "Un gruppo di giovani cammina insieme",
    width: 420,
    height: 238,
  },
  palace: {
    src: palaceAsset.url,
    alt: "Facciata di un palazzo storico di Taranto",
    width: 420,
    height: 240,
  },
  studio: {
    src: studioAsset.url,
    alt: "Una ragazza con le cuffie parla al microfono",
    width: 1200,
    height: 463,
  },
} as const;

export type EditorialImage = (typeof images)[keyof typeof images];

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  quote?: string;
};

export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: EditorialImage;
  intro: string;
  sections: ArticleSection[];
};

export type Episode = {
  slug: string;
  number: string;
  title: string;
  excerpt: string;
  image: EditorialImage;
  format: string;
  introduction: string;
  topics: { title: string; text: string }[];
  relatedArticleSlug: string;
};

export const navigation = [
  { to: "/", label: "Home" },
  { to: "/podcast", label: "Podcast" },
  { to: "/approfondimenti", label: "Approfondimenti" },
  { to: "/storie", label: "Storie" },
  { to: "/territorio", label: "Territorio" },
  { to: "/chi-siamo", label: "Chi siamo" },
] as const;

export const articles: Article[] = [
  {
    slug: "il-mare-di-taranto-problema-o-opportunita",
    category: "Ambiente",
    title: "Il mare di Taranto: problema o opportunità?",
    excerpt:
      "Il mare è paesaggio, lavoro e memoria. Ripensare il rapporto con l’acqua significa immaginare una città più consapevole e aperta.",
    image: images.sailing,
    intro:
      "A Taranto il mare non è una semplice cornice. È una presenza quotidiana che attraversa il modo di abitare, di lavorare e di raccontare la città. Guardarlo con attenzione vuol dire riconoscerne insieme la bellezza, le fragilità e le possibilità.",
    sections: [
      {
        heading: "Una relazione da ricostruire",
        paragraphs: [
          "Il rapporto tra la città e il suo mare è fatto di luoghi diversi: il lungomare, i due mari, la costa, i quartieri che guardano l’acqua e quelli che sembrano esserne più distanti. Ognuno racconta un modo differente di vivere Taranto.",
          "Parlare di opportunità non significa ignorare le criticità ambientali. Significa piuttosto mettere al centro la conoscenza, la cura e la partecipazione, affinché la tutela del mare diventi un percorso condiviso e non un tema affidato soltanto agli specialisti.",
        ],
        quote:
          "Prendersi cura del mare è anche prendersi cura del modo in cui immaginiamo il futuro.",
      },
      {
        heading: "Conoscere per partecipare",
        paragraphs: [
          "La qualità dell’informazione è il primo passo. Servono dati leggibili, fonti chiare e spazi di confronto nei quali cittadini, ricercatori, pescatori, associazioni e istituzioni possano ascoltarsi senza semplificazioni.",
          "Anche le piccole esperienze contano: una passeggiata guidata, un incontro a scuola, un racconto orale o una giornata di pulizia possono avvicinare le persone ai luoghi e creare una sensibilità che dura nel tempo.",
        ],
      },
      {
        heading: "Il mare come spazio comune",
        paragraphs: [
          "Una costa accessibile e vissuta è un bene collettivo. Pensare a percorsi, punti di osservazione e momenti culturali vicino all’acqua aiuta a restituire continuità tra il paesaggio e la vita dei quartieri.",
          "La domanda non è quindi soltanto che cosa il mare possa offrire a Taranto, ma che cosa la città voglia costruire intorno a esso. La risposta nasce da un lavoro paziente, capace di unire ambiente, cultura e comunità.",
        ],
      },
    ],
  },
  {
    slug: "restare-o-andare-via-i-giovani-a-taranto",
    category: "Giovani",
    title: "Restare o andare via? I giovani a Taranto",
    excerpt:
      "Non una scelta obbligata, ma un confronto aperto su studio, lavoro, legami e sul desiderio di costruire il proprio futuro in città.",
    image: images.youth,
    intro:
      "Restare, partire, tornare: per molte giovani generazioni queste parole non descrivono scelte definitive, ma tappe di un percorso. Raccontarle senza giudizio permette di capire quali condizioni rendono possibile immaginare il proprio futuro a Taranto.",
    sections: [
      {
        heading: "Oltre una scelta binaria",
        paragraphs: [
          "La partenza può essere un’opportunità di crescita, così come il ritorno può portare in città esperienze e sguardi nuovi. Il problema nasce quando andare via sembra l’unica possibilità o quando restare richiede di rinunciare alle proprie aspirazioni.",
          "Per questo il confronto deve spostarsi dai luoghi comuni alle condizioni concrete: formazione, accesso al lavoro, spazi culturali, trasporti, costo della vita e possibilità di sperimentare.",
        ],
        quote:
          "La vera scelta non dovrebbe essere tra radici e ambizione, ma tra diversi modi di costruire il proprio percorso.",
      },
      {
        heading: "Il valore degli spazi",
        paragraphs: [
          "Una città attrattiva per i giovani è una città che offre luoghi dove incontrarsi, imparare e realizzare progetti. Biblioteche, laboratori, associazioni e spazi indipendenti possono diventare infrastrutture sociali tanto quanto le strade e i servizi.",
          "Ascoltare significa anche lasciare spazio decisionale. Le iniziative pensate per i giovani funzionano meglio quando vengono costruite con loro, riconoscendo competenze, responsabilità e tempi adeguati.",
        ],
      },
      {
        heading: "Racconti che aprono possibilità",
        paragraphs: [
          "Le storie di chi è rimasto, di chi è partito e di chi è tornato non devono diventare modelli da imitare. Servono invece a mostrare una pluralità di strade e a rendere visibili gli ostacoli che spesso restano individuali e silenziosi.",
          "Dare voce a queste esperienze è un modo per trasformare un racconto privato in una domanda collettiva: che cosa possiamo fare, insieme, perché ogni scelta sia davvero libera?",
        ],
      },
    ],
  },
  {
    slug: "taranto-citta-di-cultura-e-identita",
    category: "Cultura",
    title: "Taranto, una città di cultura e identità",
    excerpt:
      "La cultura vive nei luoghi storici, ma anche nelle pratiche quotidiane, nei linguaggi nuovi e nelle persone che attraversano la città.",
    image: images.palace,
    intro:
      "L’identità di Taranto non è un racconto immobile. È fatta di eredità antiche, trasformazioni urbane, memorie familiari e linguaggi contemporanei. La cultura è lo spazio in cui questi elementi possono incontrarsi senza cancellarsi.",
    sections: [
      {
        heading: "Un patrimonio che continua a parlare",
        paragraphs: [
          "Palazzi, musei, chiese, teatri e paesaggi industriali custodiscono storie differenti. Valorizzarli non significa soltanto conservarli, ma renderli leggibili e accessibili, capaci di entrare nella vita presente.",
          "La conoscenza del passato aiuta a porre domande migliori sul presente. Un itinerario, una visita o un archivio possono diventare strumenti per osservare la città con uno sguardo più ampio.",
        ],
      },
      {
        heading: "Le pratiche culturali di ogni giorno",
        paragraphs: [
          "La cultura è anche una prova aperta in un teatro di quartiere, una libreria che organizza un incontro, un laboratorio artigiano, un festival o un gruppo di persone che recupera una tradizione locale.",
          "Queste esperienze costruiscono relazioni e creano opportunità di partecipazione. Sostenere la cultura vuol dire riconoscere il valore del lavoro, della continuità e della cura che le rendono possibili.",
        ],
        quote:
          "L’identità non si eredita soltanto: si rinnova ogni volta che qualcuno la interpreta e la condivide.",
      },
      {
        heading: "Un racconto al plurale",
        paragraphs: [
          "Non esiste un solo modo di essere tarantini. I quartieri, le generazioni e le persone arrivate da altri luoghi aggiungono prospettive che arricchiscono il racconto collettivo.",
          "Un progetto editoriale può mettere queste voci in relazione, evitando sia la nostalgia sia la ricerca di immagini a ogni costo positive. La complessità, se ben raccontata, è già una forma di identità.",
        ],
      },
    ],
  },
  {
    slug: "il-centro-storico-come-spazio-da-abitare",
    category: "Città",
    title: "Il centro storico come spazio da abitare",
    excerpt:
      "Tra memoria e trasformazione, la città vecchia pone una domanda concreta: come si costruisce un luogo vivo, accessibile e curato?",
    image: images.sunset,
    intro:
      "Il centro storico è uno dei luoghi più riconoscibili di Taranto, ma non può essere raccontato soltanto attraverso le sue vedute. È uno spazio abitato, fatto di percorsi quotidiani, relazioni e bisogni che cambiano nel tempo.",
    sections: [
      {
        heading: "Guardare oltre la cartolina",
        paragraphs: [
          "Le facciate e gli scorci sul mare raccontano una bellezza evidente. Accanto a essa esistono però questioni legate all’abitare, alla manutenzione, ai servizi e alla sicurezza degli spazi comuni.",
          "Un racconto completo tiene insieme questi piani. La tutela del patrimonio e la qualità della vita non sono obiettivi separati: possono sostenersi a vicenda quando gli interventi nascono dall’ascolto di chi vive i luoghi.",
        ],
      },
      {
        heading: "Abitare come presenza e cura",
        paragraphs: [
          "Case, botteghe, associazioni e spazi culturali mantengono attiva una rete di relazioni. Ogni attività che apre, ogni casa che torna a essere abitata e ogni iniziativa condivisa contribuisce a modificare la percezione di un quartiere.",
          "La rigenerazione non è soltanto un intervento edilizio. È anche la possibilità di attraversare una strada con tranquillità, trovare un servizio, incontrare qualcuno e sentirsi parte di un luogo.",
        ],
        quote:
          "Un centro storico vive quando può essere insieme memoria, casa e spazio di relazione.",
      },
      {
        heading: "Costruire un futuro condiviso",
        paragraphs: [
          "Le scelte sul futuro del centro storico riguardano tutta la città. Per questo hanno bisogno di obiettivi comprensibili, tempi chiari e occasioni pubbliche di confronto.",
          "Raccontare i progetti e le esperienze già in corso aiuta a rendere il cambiamento osservabile, senza nasconderne le difficoltà e senza ridurre tutto a un’attesa senza fine.",
        ],
      },
    ],
  },
  {
    slug: "lavoro-e-competenze-le-strade-del-cambiamento",
    category: "Lavoro",
    title: "Lavoro e competenze: le strade del cambiamento",
    excerpt:
      "Formazione, impresa e conoscenza possono dialogare di più. Il punto di partenza è ascoltare chi il cambiamento lo vive ogni giorno.",
    image: images.microphone,
    intro:
      "Parlare di lavoro a Taranto significa attraversare storie professionali molto diverse. Accanto alle grandi trasformazioni economiche esistono percorsi individuali, competenze artigiane, imprese, ricerca e nuove attività che meritano di essere conosciuti.",
    sections: [
      {
        heading: "Le persone prima delle categorie",
        paragraphs: [
          "Le parole transizione e innovazione descrivono processi ampi, ma il loro significato diventa chiaro soltanto quando incontrano la vita concreta: un contratto, una riqualificazione, un’assunzione, un’attività che cambia.",
          "Il racconto giornalistico può avvicinare questi piani, spiegando i meccanismi senza perdere di vista tempi, diritti e aspettative delle persone coinvolte.",
        ],
      },
      {
        heading: "Formazione come infrastruttura",
        paragraphs: [
          "La formazione non riguarda soltanto chi entra per la prima volta nel mercato del lavoro. È uno strumento continuo che permette di aggiornare competenze, cambiare percorso e riconoscere capacità già maturate.",
          "Scuole, università, centri di formazione e imprese possono costruire dialoghi più stabili, rendendo più leggibili le opportunità e riducendo la distanza tra ciò che si studia e ciò che serve davvero.",
        ],
        quote:
          "Il cambiamento diventa opportunità quando le persone hanno strumenti per attraversarlo, non soltanto annunci che lo descrivono.",
      },
      {
        heading: "Un racconto fatto di esperienze",
        paragraphs: [
          "Dare spazio a chi lavora significa riconoscere il valore delle competenze e delle idee che spesso restano invisibili. Le buone pratiche non sono slogan: sono esperienze da verificare, capire e raccontare.",
          "Questo sguardo non nega le difficoltà, ma evita che diventino l’unico racconto possibile. Informare è mettere le persone nella condizione di orientarsi e partecipare.",
        ],
      },
    ],
  },
  {
    slug: "muoversi-in-citta-e-ricucire-le-distanze",
    category: "Mobilità",
    title: "Muoversi in città e ricucire le distanze",
    excerpt:
      "Trasporti, percorsi pedonali e accessibilità determinano il modo in cui viviamo i quartieri e il tempo che dedichiamo alle relazioni.",
    image: images.skyline,
    intro:
      "La mobilità non è soltanto spostarsi da un punto all’altro. È la possibilità di raggiungere la scuola, il lavoro, i servizi e gli affetti. A Taranto, la forma del territorio rende questo tema ancora più importante.",
    sections: [
      {
        heading: "Il tempo della città",
        paragraphs: [
          "Un percorso inefficiente incide sulle giornate e può limitare le scelte. Chi non guida, chi studia, chi lavora su turni o chi ha esigenze di accessibilità vive la mobilità in modi differenti.",
          "Ascoltare queste esperienze permette di individuare problemi che una mappa non mostra: attese, collegamenti mancanti, attraversamenti difficili e informazioni poco chiare.",
        ],
      },
      {
        heading: "Distanze fisiche e sociali",
        paragraphs: [
          "Quando un quartiere è difficile da raggiungere, la distanza diventa anche culturale ed economica. Collegamenti affidabili e spazi pubblici accessibili aiutano invece a mettere in relazione persone e opportunità.",
          "Camminare e usare la bicicletta possono far parte della risposta, ma richiedono condizioni reali di sicurezza e continuità. Ogni scelta va valutata insieme al trasporto pubblico e ai bisogni di tutti.",
        ],
        quote:
          "Una città più vicina non è soltanto una città più veloce: è una città che rende più semplici le relazioni.",
      },
      {
        heading: "Progettare con chi si muove",
        paragraphs: [
          "I dati sui flussi sono importanti, ma lo sono anche i racconti quotidiani. Una mappatura partecipata può far emergere percorsi informali, ostacoli ricorrenti e luoghi nei quali intervenire prima.",
          "Rendere pubblici obiettivi e risultati aiuta poi a seguire il cambiamento nel tempo. La mobilità diventa così un tema comprensibile, sul quale ogni persona può contribuire con osservazioni precise.",
        ],
      },
    ],
  },
];

export const episodes: Episode[] = [
  {
    slug: "il-futuro-di-taranto-idee-persone-progetti",
    number: "01",
    title: "Il futuro di Taranto: idee, persone, progetti",
    excerpt:
      "Un confronto per immaginare insieme la città di domani, partendo dalle esperienze già in cammino.",
    image: images.microphone,
    format: "45 min",
    introduction:
      "Che cosa significa immaginare il futuro di una città senza ridurlo a una promessa o a un elenco di problemi? In questa conversazione mettiamo al centro le idee che nascono dalle persone, la capacità di fare rete e il valore dei progetti che costruiscono risultati concreti.",
    topics: [
      {
        title: "Partire dall’ascolto",
        text: "Perché i progetti più solidi nascono dalla conoscenza dei bisogni e dei luoghi.",
      },
      {
        title: "Fare rete",
        text: "Come associazioni, imprese, scuole e cittadini possono lavorare su obiettivi comuni.",
      },
      {
        title: "Raccontare i risultati",
        text: "L’importanza di seguire un progetto nel tempo, includendo ostacoli e cambiamenti.",
      },
    ],
    relatedArticleSlug: "il-centro-storico-come-spazio-da-abitare",
  },
  {
    slug: "il-mare-che-ci-racconta",
    number: "02",
    title: "Il mare che ci racconta",
    excerpt:
      "Ambiente, memoria e lavoro: una conversazione sul legame tra Taranto e il suo paesaggio d’acqua.",
    image: images.sailing,
    format: "Podcast",
    introduction:
      "Il mare attraversa il linguaggio e la memoria di Taranto. Parlarne significa mettere in relazione tutela ambientale, attività economiche, accesso alla costa ed educazione, senza contrapporre in modo semplicistico natura e sviluppo.",
    topics: [
      {
        title: "Un bene comune",
        text: "Il mare come spazio condiviso del quale tutti possono prendersi cura.",
      },
      {
        title: "Conoscenza accessibile",
        text: "Perché dati e informazioni devono essere comprensibili anche a chi non è specialista.",
      },
      {
        title: "Nuove relazioni con la costa",
        text: "Esperienze culturali e sociali che avvicinano le persone al paesaggio.",
      },
    ],
    relatedArticleSlug: "il-mare-di-taranto-problema-o-opportunita",
  },
  {
    slug: "generazioni-in-movimento",
    number: "03",
    title: "Generazioni in movimento",
    excerpt:
      "Restare, partire e tornare: voci e domande sui percorsi dei giovani che vivono o scelgono Taranto.",
    image: images.youth,
    format: "Podcast",
    introduction:
      "Non esiste un’unica storia giovanile. In questo episodio osserviamo i diversi modi di costruire il proprio percorso e le condizioni che possono trasformare una scelta subita in una scelta libera.",
    topics: [
      {
        title: "Radici senza confini",
        text: "Come mantenere un legame con la città anche quando il proprio percorso passa altrove.",
      },
      {
        title: "Spazi per sperimentare",
        text: "Il ruolo dei luoghi culturali e sociali nel creare opportunità di partecipazione.",
      },
      {
        title: "Tornare con nuove idee",
        text: "Il valore delle competenze e degli sguardi maturati in altri contesti.",
      },
    ],
    relatedArticleSlug: "restare-o-andare-via-i-giovani-a-taranto",
  },
  {
    slug: "la-cultura-come-spazio-comune",
    number: "04",
    title: "La cultura come spazio comune",
    excerpt:
      "Dal patrimonio alle pratiche contemporanee: che cosa rende viva l’identità culturale di una città.",
    image: images.palace,
    format: "Podcast",
    introduction:
      "La cultura non è soltanto ciò che conserviamo, ma anche ciò che facciamo insieme. Questa puntata esplora il rapporto tra memoria, luoghi, creatività e partecipazione, con uno sguardo attento alle esperienze di quartiere.",
    topics: [
      {
        title: "Patrimonio da vivere",
        text: "Come avvicinare i luoghi storici alla vita quotidiana e alle nuove generazioni.",
      },
      {
        title: "Pratiche indipendenti",
        text: "Il valore delle iniziative che creano comunità attraverso arte, lettura e musica.",
      },
      {
        title: "Un’identità plurale",
        text: "Perché il racconto della città diventa più ricco quando include voci differenti.",
      },
    ],
    relatedArticleSlug: "taranto-citta-di-cultura-e-identita",
  },
  {
    slug: "competenze-per-il-domani",
    number: "05",
    title: "Competenze per il domani",
    excerpt:
      "Formazione e lavoro si incontrano: una conversazione sui percorsi che rendono possibile il cambiamento.",
    image: images.studio,
    format: "Podcast",
    introduction:
      "Le trasformazioni economiche pongono domande concrete sui saperi necessari per il futuro. Parliamo di formazione continua, orientamento e dialogo tra realtà formative e mondo del lavoro, mantenendo al centro le persone.",
    topics: [
      {
        title: "Imparare nel tempo",
        text: "La formazione come percorso continuo e non come una fase limitata alla giovinezza.",
      },
      {
        title: "Competenze visibili",
        text: "Come riconoscere esperienze e capacità maturate anche fuori dai percorsi tradizionali.",
      },
      {
        title: "Orientarsi meglio",
        text: "Informazioni chiare per comprendere opportunità, diritti e strumenti disponibili.",
      },
    ],
    relatedArticleSlug: "lavoro-e-competenze-le-strade-del-cambiamento",
  },
  {
    slug: "quartieri-in-relazione",
    number: "06",
    title: "Quartieri in relazione",
    excerpt:
      "Mobilità e spazi pubblici: come ridurre le distanze e costruire una città più accessibile per tutti.",
    image: images.skyline,
    format: "Podcast",
    introduction:
      "La distanza tra due quartieri non si misura soltanto in chilometri. Dipende dai collegamenti, dalla qualità degli spazi e dalla possibilità di muoversi in modo autonomo. In questa puntata osserviamo la città attraverso i percorsi quotidiani.",
    topics: [
      {
        title: "Muoversi senza ostacoli",
        text: "Perché accessibilità e informazioni chiare cambiano l’esperienza della città.",
      },
      {
        title: "Spazi di incontro",
        text: "Il ruolo delle strade e delle piazze nella costruzione delle relazioni.",
      },
      {
        title: "Progettare insieme",
        text: "Come i racconti di chi vive i quartieri possono orientare scelte più utili.",
      },
    ],
    relatedArticleSlug: "muoversi-in-citta-e-ricucire-le-distanze",
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getEpisode(slug: string) {
  return episodes.find((episode) => episode.slug === slug);
}

export function getReadingTime(article: Article) {
  const words = [article.intro, ...article.sections.flatMap((section) => section.paragraphs)]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 180));
}
