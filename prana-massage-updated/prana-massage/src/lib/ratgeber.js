// Ratgeber (guide) articles for each Prana service.
// Prices and durations mirror src/components/ServicesSection.jsx.
// Wording rule: describe effects as "kann ... unterstützen / fördern",
// never as a promised cure (Heilmittelwerbegesetz).
//
// A section with `todo` renders as a highlighted placeholder that still
// needs text from Prana. An article with `draft: true` is set to noindex
// and left out of the sitemap until it is filled in.

export const SITE_URL = "https://www.prana-massage.com";

// All articles, including drafts. Drafts are kept here so their structure
// is ready, but they are not published anywhere until `draft` is removed.
const allArticles = [
  {
    slug: "prana-heilung",
    draft: true,
    featured: true,
    title: "Prana-Heilung",
    h1: "Prana-Heilung bei Prana Massage in Nürnberg",
    metaTitle: "Prana-Heilung in Nürnberg | Prana Massage Praxis",
    metaDescription:
      "Was ist Prana-Heilung und wie läuft eine Sitzung ab? Alles zur ganzheitlichen Behandlung in der Prana Massage Praxis, Sulzbacher Str. 94, Nürnberg.",
    teaser:
      "Unsere ganzheitliche Behandlung, nach der die Praxis benannt ist. Was dahintersteckt und wie eine Sitzung abläuft.",
    intro:
      "Prana ist ein Wort aus dem Sanskrit und steht für Atem und Lebensenergie. Die Prana-Heilung ist die Behandlung, nach der unsere Praxis benannt ist.",
    prices: [],
    video: {
      src: "https://www.youtube.com/embed/PtSXaPU0Pu8",
      title: "Wie funktioniert Prana-Heilung?",
    },
    sections: [
      {
        heading: "Was ist Prana-Heilung?",
        todo: "Beschreibung von Prana: Was ist Prana-Heilung, woher kommt sie und was macht sie aus?",
      },
      {
        heading: "So läuft eine Sitzung ab",
        todo: "Ablauf einer Sitzung: Was passiert vor, während und nach der Behandlung?",
      },
      {
        heading: "Für wen ist Prana-Heilung geeignet?",
        todo: "Für wen eignet sich die Behandlung, und mit welchen Anliegen kommen Kundinnen und Kunden?",
      },
      {
        heading: "Unterschied zur Aura und Chakra Reinigung",
        todo: "Wie unterscheidet sich Prana-Heilung von der Aura und Chakra Reinigung?",
      },
      {
        heading: "Dauer und Preis",
        todo: "Ist Prana-Heilung einzeln buchbar? Dauer und Preis.",
      },
    ],
    benefits: [],
    suitable: [],
    avoid: [],
    faq: [],
    related: [
      "aura-chakra-reinigung",
      "schmerzfrei-massage",
      "schroepfen",
      "sportmassage",
      "hot-stone-massage",
      "oel-massage",
      "reflexzonenmassage",
    ],
  },

  {
    slug: "schmerzfrei-massage",
    title: "Schmerzfrei Massage",
    h1: "Schmerzfrei Massage in Nürnberg",
    metaTitle: "Schmerzfrei Massage in Nürnberg | Prana Massage Praxis",
    metaDescription:
      "Gezielte Massage für verspannte Stellen in Nacken, Schultern und Rücken. 30 Min. für 50 €, 60 Min. für 75 €. Prana Massage Praxis, Sulzbacher Str. 94, Nürnberg.",
    teaser:
      "Gezielte Massage für verspannte Stellen in Nacken, Schultern und Rücken.",
    intro:
      "Die Schmerzfrei Massage ist unsere gezielte Behandlung für Bereiche, die sich fest und verspannt anfühlen. Statt den ganzen Körper gleichmäßig zu massieren, arbeiten wir dort, wo es Sie stört. Häufig sind das Nacken, Schultern oder der untere Rücken.",
    prices: [
      { duration: "30 Min.", price: "50 €" },
      { duration: "60 Min.", price: "75 €" },
    ],
    sections: [
      {
        heading: "So läuft die Behandlung ab",
        paragraphs: [
          "Zu Beginn sagen Sie uns, wo es zieht oder drückt. Die Muskulatur wird zuerst mit ruhigen Griffen erwärmt und danach gezielt mit Druck- und Knettechniken bearbeitet.",
          "Wie fest massiert wird, richtet sich nach Ihrem Empfinden. Wenn der Druck zu stark ist, sagen Sie es einfach, dann passen wir ihn an.",
        ],
      },
      {
        heading: "30 oder 60 Minuten?",
        paragraphs: [
          "Die 30 Minuten reichen, wenn eine einzelne Stelle stört, zum Beispiel der Nacken nach langen Tagen am Schreibtisch. Die 60 Minuten lohnen sich, wenn mehrere Bereiche verspannt sind oder Sie sich zusätzlich Zeit zum Entspannen nehmen möchten.",
        ],
      },
    ],
    benefits: [
      "kann Verspannungen in Nacken, Schultern und Rücken lösen",
      "fördert die Durchblutung der Muskulatur",
      "kann das Gefühl von Steifheit verringern und die Beweglichkeit unterstützen",
      "hilft beim Abschalten vom Alltag",
    ],
    suitable: [
      "Menschen, die viel am Schreibtisch oder am Bildschirm arbeiten",
      "alle mit festen, verspannten Stellen in Nacken, Schultern oder Rücken",
      "alle, die eine gezielte Massage statt einer reinen Wohlfühlmassage suchen",
    ],
    avoid: [
      "bei akuten Verletzungen, Fieber oder Entzündungen",
      "kurz nach Operationen",
      "bei starken oder unklaren Schmerzen: bitte vorher ärztlich abklären lassen",
    ],
    faq: [
      {
        q: "Tut die Schmerzfrei Massage weh?",
        a: "Gezielter Druck auf feste Stellen kann kurz unangenehm sein. Die Stärke passen wir während der Behandlung an Sie an.",
      },
      {
        q: "Wie oft sollte ich kommen?",
        a: "Das hängt von Ihren Beschwerden ab. Bei hartnäckigen Verspannungen sind mehrere Termine in kürzeren Abständen meist sinnvoller als ein einzelner.",
      },
      {
        q: "Was ziehe ich zur Massage an?",
        a: "Bequeme Kleidung reicht. Für die Massage legen Sie die Kleidung an den Bereichen ab, die behandelt werden.",
      },
    ],
    related: ["schroepfen", "sportmassage", "hot-stone-massage"],
  },

  {
    slug: "schroepfen",
    title: "Schröpfen / Hijama",
    h1: "Schröpfen in Nürnberg: Vakuum-Schröpfen, Hacamat und Hijama",
    metaTitle: "Schröpfen & Hijama in Nürnberg | Prana Massage Praxis",
    metaDescription:
      "Schröpfen mit Vakuumpumpen (Hacamat, Hijama) in Nürnberg. Ablauf, Wirkung, Abdrücke und für wen es geeignet ist. 60 Min. für 75 €.",
    teaser:
      "Traditionelles Schröpfen mit Vakuumpumpen, auch bekannt als Hacamat und Hijama.",
    intro:
      "Schröpfen ist eine traditionelle Behandlung, die in vielen Kulturen bekannt ist. Im Arabischen heißt sie Hijama (حجامة), im Türkischen Hacamat. Dabei werden Schröpfgläser auf die Haut gesetzt und mit Unterdruck angesaugt. Wir arbeiten mit Vakuumpumpen, so lässt sich die Saugkraft fein dosieren.",
    prices: [{ duration: "60 Min.", price: "75 €" }],
    sections: [
      {
        heading: "So läuft das Schröpfen ab",
        paragraphs: [
          "Die Gläser werden meist auf Rücken und Schultern gesetzt. Mit der Vakuumpumpe entsteht ein Unterdruck, der die Haut und das Gewebe darunter leicht anhebt.",
          "Je nach Behandlung bleiben die Gläser einige Minuten an einer Stelle oder werden über die eingeölte Haut bewegt. Die Saugkraft wird an Ihr Empfinden angepasst.",
        ],
      },
      {
        heading: "Die Abdrücke nach dem Schröpfen",
        paragraphs: [
          "Nach dem Schröpfen sind runde, rote bis violette Abdrücke normal. Sie entstehen durch den Unterdruck und verblassen in der Regel innerhalb weniger Tage bis etwa zwei Wochen. Wenn Sie in den Tagen danach einen besonderen Anlass haben, planen Sie den Termin am besten mit etwas Abstand.",
        ],
      },
    ],
    benefits: [
      "fördert die Durchblutung im behandelten Bereich",
      "kann Verspannungen in Rücken und Schultern lösen",
      "wird als lockernd und wohltuend empfunden",
      "lässt sich gut mit einer Massage kombinieren",
    ],
    suitable: [
      "Menschen mit festen Verspannungen im Rücken- und Schulterbereich",
      "alle, die Schröpfen als traditionelle Behandlung kennen und schätzen",
      "Sportler zur Unterstützung der Regeneration",
    ],
    avoid: [
      "bei Einnahme von Blutverdünnern oder bei Blutgerinnungsstörungen",
      "bei Hautverletzungen, Ekzemen oder Entzündungen an der behandelten Stelle",
      "bei Fieber",
      "in der Schwangerschaft: bitte vorher ärztlich abklären lassen",
    ],
    faq: [
      {
        q: "Tut Schröpfen weh?",
        a: "Das Ansaugen fühlt sich wie ein kräftiges Ziehen an. Die meisten empfinden es als gut aushaltbar, und die Stärke lässt sich jederzeit verringern.",
      },
      {
        q: "Ist Hacamat dasselbe wie Schröpfen?",
        a: "Ja. Hacamat ist die türkische und Hijama die arabische Bezeichnung für Schröpfen. Wir bieten Schröpfen mit Vakuumpumpen an.",
      },
      {
        q: "Wie lange sieht man die Abdrücke?",
        a: "Meist einige Tage bis etwa zwei Wochen. Das ist von Person zu Person unterschiedlich.",
      },
    ],
    related: ["schmerzfrei-massage", "sportmassage"],
  },

  {
    slug: "sportmassage",
    title: "Sport- und starke Massage",
    h1: "Sportmassage und starke Massage in Nürnberg",
    metaTitle: "Sportmassage in Nürnberg | Prana Massage Praxis",
    metaDescription:
      "Kräftige Massage für Sportler und aktive Menschen. 30 Min. für 50 €, 60 Min. für 95 €. Prana Massage Praxis, Sulzbacher Str. 94, Nürnberg.",
    teaser:
      "Kräftige Massage mit festem Druck für Sportler und alle, die es intensiv mögen.",
    intro:
      "Die Sport- und starke Massage ist für alle, die es kräftig mögen: Sportler, Menschen mit körperlich fordernder Arbeit und alle, denen eine sanfte Massage zu wenig ist. Wir arbeiten mit festem Druck und tiefen Griffen in der Muskulatur.",
    prices: [
      { duration: "30 Min.", price: "50 €" },
      { duration: "60 Min.", price: "95 €" },
    ],
    sections: [
      {
        heading: "So läuft die Behandlung ab",
        paragraphs: [
          "Vorab klären wir, welche Muskeln besonders belastet sind, zum Beispiel durch Laufen, Krafttraining oder Ballsport. Massiert wird mit kräftigen Knet- und Streichgriffen, bei Bedarf ergänzt durch Dehnungen.",
          "Die 30 Minuten eignen sich für einzelne Bereiche, etwa die Beine nach dem Lauftraining. In 60 Minuten wird der ganze Körper behandelt.",
        ],
      },
      {
        heading: "Vor oder nach dem Training?",
        paragraphs: [
          "Direkt nach einem harten Wettkampf ist eine leichte Behandlung angenehmer. Eine intensive Massage passt besser ein bis zwei Tage später, wenn die Muskulatur sich etwas erholt hat.",
        ],
      },
    ],
    benefits: [
      "kann die Regeneration nach dem Training unterstützen",
      "lockert stark beanspruchte Muskulatur",
      "fördert die Durchblutung",
      "kann helfen, die Muskulatur geschmeidig zu halten",
    ],
    suitable: [
      "Läufer, Kraftsportler und Mannschaftssportler",
      "Menschen mit körperlich anstrengender Arbeit",
      "alle, die eine Massage mit festem Druck bevorzugen",
    ],
    avoid: [
      "bei frischen Verletzungen wie Zerrungen, Faserrissen oder Prellungen",
      "bei Fieber oder Entzündungen",
      "bei unklaren Schmerzen: bitte vorher ärztlich abklären lassen",
    ],
    faq: [
      {
        q: "Muss ich Sportler sein?",
        a: "Nein. Die Behandlung passt für alle, die eine kräftige Massage mögen.",
      },
      {
        q: "Habe ich danach Muskelkater?",
        a: "Nach einer intensiven Massage kann sich die Muskulatur am nächsten Tag etwas empfindlich anfühlen. Das legt sich in der Regel schnell.",
      },
      {
        q: "Was ist der Unterschied zur Schmerzfrei Massage?",
        a: "Die Schmerzfrei Massage konzentriert sich auf einzelne verspannte Stellen. Die Sportmassage behandelt die beanspruchte Muskulatur großflächiger und mit mehr Druck.",
      },
    ],
    related: ["schroepfen", "schmerzfrei-massage"],
  },

  {
    slug: "hot-stone-massage",
    title: "Hot Stone Massage",
    h1: "Hot Stone Massage in Nürnberg",
    metaTitle: "Hot Stone Massage in Nürnberg | Prana Massage Praxis",
    metaDescription:
      "Massage mit warmen Basaltsteinen für tiefe Entspannung. 60 Min. für 75 €. Prana Massage Praxis, Sulzbacher Str. 94, Nürnberg.",
    teaser:
      "Warme Basaltsteine und ruhige Massagegriffe für tiefe Entspannung.",
    intro:
      "Bei der Hot Stone Massage werden erwärmte Basaltsteine auf den Körper gelegt und zum Massieren genutzt. Die Wärme dringt angenehm in die Muskulatur ein und macht die Massage besonders entspannend.",
    prices: [{ duration: "60 Min.", price: "75 €" }],
    sections: [
      {
        heading: "So läuft die Behandlung ab",
        paragraphs: [
          "Die glatten Basaltsteine werden vorab erwärmt und vor dem Auflegen auf ihre Temperatur geprüft. Sie liegen zum Beispiel entlang des Rückens oder in den Handflächen, während andere Bereiche mit warmem Öl und den Steinen massiert werden.",
          "Wenn sich ein Stein zu warm anfühlt, sagen Sie Bescheid. Dann wird er sofort angepasst.",
        ],
      },
      {
        heading: "Hot Stone oder Öl-Massage?",
        paragraphs: [
          "Beide Behandlungen sind ruhig und entspannend. Die Hot Stone Massage bringt durch die Steine zusätzlich viel Wärme mit und ist deshalb besonders an kalten Tagen beliebt. Wer es ganz sanft mag, ist mit der Massage mit warmen Ölen gut beraten.",
        ],
      },
    ],
    benefits: [
      "die Wärme kann die Muskulatur entspannen",
      "kann beim Stressabbau helfen",
      "wirkt wohltuend, wenn Ihnen oft kalt ist",
      "lädt zum tiefen Abschalten ein",
    ],
    suitable: [
      "alle, die vor allem entspannen möchten",
      "Menschen, denen schnell kalt ist",
      "als Auszeit oder als Geschenk",
    ],
    avoid: [
      "bei Krampfadern oder Venenleiden",
      "bei Herz-Kreislauf-Erkrankungen, Diabetes mit Empfindungsstörungen oder akuten Entzündungen",
      "bei Sonnenbrand oder gereizter Haut",
      "in der Schwangerschaft: bitte vorher ärztlich abklären lassen",
    ],
    faq: [
      {
        q: "Wie heiß sind die Steine?",
        a: "Die Steine sind warm, nicht heiß. Die Temperatur wird vor dem Auflegen geprüft und an Ihr Empfinden angepasst.",
      },
      {
        q: "Muss ich mich vorbereiten?",
        a: "Nein. Kommen Sie am besten ohne volle Mahlzeit direkt davor und planen Sie danach etwas Ruhe ein.",
      },
      {
        q: "Kann ich die Hot Stone Massage verschenken?",
        a: "Ja, Sie können Behandlungen als Gutschein verschenken. Sprechen Sie uns dazu einfach an.",
      },
    ],
    related: ["oel-massage", "schmerzfrei-massage"],
  },

  {
    slug: "oel-massage",
    title: "Sanfte Massage mit warmen Ölen",
    h1: "Sanfte Massage mit warmen Ölen in Nürnberg",
    metaTitle: "Öl-Massage in Nürnberg | Prana Massage Praxis",
    metaDescription:
      "Sanfte Entspannungsmassage mit warmen Ölen. 30 Min. für 38 €, 90 Min. für 125 €. Prana Massage Praxis, Sulzbacher Str. 94, Nürnberg.",
    teaser:
      "Sanfte, ruhige Massage mit warmen Ölen zum Abschalten.",
    intro:
      "Die sanfte Massage mit warmen Ölen ist unsere ruhigste Behandlung. Mit fließenden Griffen und angewärmtem Öl steht hier die Entspannung im Vordergrund, nicht der feste Druck.",
    prices: [
      { duration: "30 Min.", price: "38 €" },
      { duration: "90 Min.", price: "125 €" },
    ],
    sections: [
      {
        heading: "So läuft die Behandlung ab",
        paragraphs: [
          "Das Öl wird vor der Massage angewärmt und mit langen, gleichmäßigen Streichungen aufgetragen. Der Druck bleibt sanft, das Tempo ruhig.",
          "In 30 Minuten wird ein Bereich wie der Rücken behandelt. Die 90 Minuten sind eine ausgedehnte Ganzkörpermassage mit viel Zeit zum Abschalten.",
        ],
      },
    ],
    benefits: [
      "kann helfen, Stress abzubauen und zur Ruhe zu kommen",
      "pflegt die Haut",
      "kann das Wohlbefinden und einen erholsamen Schlaf unterstützen",
      "sanft genug auch für empfindliche Menschen",
    ],
    suitable: [
      "alle, die eine sanfte Massage ohne starken Druck mögen",
      "Menschen in stressigen Phasen",
      "als längere Auszeit oder als Geschenk",
    ],
    avoid: [
      "bei Fieber, akuten Entzündungen oder offenen Hautstellen",
      "bei bekannten Allergien gegen Massageöle: bitte vorher Bescheid geben",
    ],
    faq: [
      {
        q: "Welche Dauer passt zu mir?",
        a: "Die 30 Minuten sind ideal für eine kurze Pause. Die 90 Minuten lohnen sich, wenn Sie richtig abschalten möchten.",
      },
      {
        q: "Bleibt Öl auf der Haut?",
        a: "Ein leichter Ölfilm kann bleiben. Er zieht mit der Zeit ein und pflegt die Haut.",
      },
      {
        q: "Ist die Öl-Massage auch etwas gegen Verspannungen?",
        a: "Sie lockert leicht, steht aber vor allem für Entspannung. Für gezielte Arbeit an festen Stellen ist die Schmerzfrei Massage besser geeignet.",
      },
    ],
    related: ["hot-stone-massage", "reflexzonenmassage"],
  },

  {
    slug: "reflexzonenmassage",
    title: "Reflexzonenmassage Füße",
    h1: "Reflexzonenmassage der Füße in Nürnberg",
    metaTitle: "Fußreflexzonenmassage in Nürnberg | Prana Massage Praxis",
    metaDescription:
      "Fußreflexzonenmassage in Nürnberg: Ablauf, Hintergrund und für wen sie geeignet ist. 60 Min. für 75 €. Prana Massage Praxis, Sulzbacher Str. 94.",
    teaser:
      "Gezielter Druck auf die Reflexzonen der Füße für Entspannung im ganzen Körper.",
    intro:
      "Bei der Reflexzonenmassage werden bestimmte Punkte an den Füßen mit gezieltem Druck behandelt. Nach der Lehre der Reflexzonentherapie sind die Füße ein Abbild des ganzen Körpers, und jede Zone steht für einen Körperbereich.",
    prices: [{ duration: "60 Min.", price: "75 €" }],
    sections: [
      {
        heading: "So läuft die Behandlung ab",
        paragraphs: [
          "Sie liegen bequem, während die Füße erst mit ruhigen Griffen gelockert und dann Zone für Zone mit Daumen und Fingern behandelt werden. Einzelne Punkte können sich empfindlicher anfühlen als andere.",
        ],
      },
      {
        heading: "Hintergrund",
        paragraphs: [
          "Die Zuordnung der Fußzonen zu Organen und Körperbereichen stammt aus der Erfahrungsheilkunde und ist wissenschaftlich nicht belegt. Viele Menschen empfinden die Behandlung trotzdem als tief entspannend und wohltuend.",
        ],
      },
    ],
    benefits: [
      "wirkt tief entspannend",
      "kann müde und schwere Füße beleben",
      "fördert die Durchblutung der Füße",
      "eine ruhige Behandlung, bei der Sie bekleidet bleiben können",
    ],
    suitable: [
      "Menschen, die viel stehen oder gehen",
      "alle, die eine ruhige Behandlung ohne Ganzkörpermassage suchen",
      "als Ergänzung zu anderen Massagen",
    ],
    avoid: [
      "bei Fußpilz, Wunden oder Entzündungen an den Füßen",
      "bei Thrombose oder Venenentzündungen",
      "bei Fieber",
      "in der Schwangerschaft: bitte vorher ärztlich abklären lassen",
    ],
    faq: [
      {
        q: "Muss ich mich ausziehen?",
        a: "Nein. Bei der Fußreflexzonenmassage werden nur die Füße und Unterschenkel freigelegt.",
      },
      {
        q: "Tut die Reflexzonenmassage weh?",
        a: "Einzelne Punkte können empfindlich sein. Der Druck wird an Ihr Empfinden angepasst.",
      },
      {
        q: "Wie fühle ich mich danach?",
        a: "Viele fühlen sich danach entspannt und etwas müde. Gönnen Sie sich nach der Behandlung etwas Ruhe und trinken Sie ausreichend Wasser.",
      },
    ],
    related: ["oel-massage", "aura-chakra-reinigung"],
  },

  {
    slug: "aura-chakra-reinigung",
    title: "Aura und Chakra Reinigung",
    h1: "Aura und Chakra Reinigung in Nürnberg",
    metaTitle: "Aura & Chakra Reinigung in Nürnberg | Prana Massage Praxis",
    metaDescription:
      "Ganzheitliche Energiebehandlung zur Reinigung der Aura und Harmonisierung der Chakren. 60 Min. für 75 €. Prana Massage Praxis, Nürnberg.",
    teaser:
      "Ganzheitliche Energiebehandlung zur Reinigung der Aura und Harmonisierung der Chakren.",
    intro:
      "Die Aura und Chakra Reinigung ist eine ganzheitliche Energiebehandlung. Ziel ist es, die Aura zu reinigen, die Chakren zu harmonisieren und neue Energie aufzufüllen.",
    prices: [{ duration: "60 Min.", price: "75 €" }],
    sections: [
      {
        heading: "Was sind Chakren?",
        paragraphs: [
          "Der Begriff Chakra stammt aus dem Sanskrit und bedeutet Rad. In der indischen Lehre gelten die sieben Hauptchakren als Energiezentren entlang der Wirbelsäule, vom Wurzelchakra bis zum Kronenchakra. Die Aura wird als Energiefeld verstanden, das den Körper umgibt.",
        ],
      },
      {
        heading: "So läuft die Behandlung ab",
        todo: "Ablauf der Aura und Chakra Reinigung bei Prana: Was passiert während der 60 Minuten?",
      },
    ],
    benefits: [
      "eine Stunde Ruhe und bewusste Entspannung",
      "kann helfen, zur Ruhe zu kommen und neue Kraft zu schöpfen",
      "ganzheitlicher Ansatz für Körper und Geist",
    ],
    suitable: [
      "Menschen, die sich für Energiearbeit und ganzheitliche Behandlungen interessieren",
      "alle, die sich erschöpft fühlen und eine ruhige Auszeit suchen",
    ],
    avoid: [],
    faq: [
      {
        q: "Ist die Aura und Chakra Reinigung eine medizinische Behandlung?",
        a: "Nein. Es handelt sich um eine ganzheitliche Energiebehandlung, die keine ärztliche Diagnose oder Therapie ersetzt.",
      },
    ],
    related: ["prana-heilung", "reflexzonenmassage"],
  },
];

// Only finished articles are published: drafts get no page, no link and
// no sitemap entry.
export const articles = allArticles.filter((a) => !a.draft);

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug);
}

export function getRelated(article) {
  return article.related
    .map((slug) => getArticle(slug))
    .filter(Boolean);
}

export function lowestPrice(article) {
  if (!article.prices.length) return null;
  const nums = article.prices.map((p) => parseInt(p.price, 10));
  return `${Math.min(...nums)} €`;
}
