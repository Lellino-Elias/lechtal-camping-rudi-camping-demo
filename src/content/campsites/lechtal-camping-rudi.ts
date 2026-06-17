import type { CampsiteConfig } from "../types";

/**
 * Lechtal Camping Rudi — Häselgehr, Tiroler Lechtal.
 * 100 % quellbasiert (raw/digest). Bilder: nachweislich von DIESEM Platz, je einmalig.
 * Kein theme-Feld (Original-Palette), heroVariant "center".
 */
const IMG = "/campsites/lechtal-camping-rudi";

const lechtalCampingRudi: CampsiteConfig = {
  name: "Lechtal Camping Rudi",
  shortName: "Camping Rudi",
  slug: "lechtal-camping-rudi",
  ort: "Häselgehr",
  region: "Tirol",
  brandKind: "Camping · Sommer & Winter",
  regionLong: "Tiroler Lechtal · Tirol · Österreich",

  heroVariant: "center",

  claim: "Camping am wilden Lech — Sommer wie Winter",
  claimEmphasis: "am wilden Lech",
  emailDetail: "euer Campingplatz direkt am Lech auf 1000 Metern",
  intro:
    "Zwischen einem Bach und dem Lech, auf 1000 Metern im Tiroler Lechtal: ebene Wiesenplätze, klare Bergluft und der Fluss direkt am Platz — Camping für Wanderer, Radler und Familien, im Sommer wie im Winter.",

  // Kein Logo-Bild: einzige Logodatei ist 300×300 (tooSmall, Marken-Logo „A LECHTAL
  // CAMPING RUDI"); keine höher aufgelöste Version vorhanden. Template degradiert ehrlich
  // zur Wortmarke „CAMPING RUDI" (shortName) im Footer — keine niedrig aufgelöste Datei ausgeliefert.

  statement: {
    text: "Bei uns rauscht der Lech direkt am Platz vorbei — Wiese, Wasser und Berge ringsum.",
    emphasis: "direkt am Platz",
  },

  pillars: [
    {
      title: "Direkt am Lech",
      text: "Der wilde Lech fließt direkt am Platz vorbei — Kanusport und Bootsausstieg gehören einfach dazu.",
      image: { src: `${IMG}/gallery-f0b4b6db50.webp`, alt: "Blick von oben auf den Campingplatz und den Lech bei Häselgehr" },
    },
    {
      title: "Sommer wie Winter",
      text: "Im Sommer Wandern und Radeln, im Winter rund 120 km Loipe und Naturrodelbahnen vor der Tür.",
      image: { src: `${IMG}/gallery-acfc964d0b.webp`, alt: "Schneeschuhwanderer in der sonnigen Winterlandschaft am Lechtal" },
    },
    {
      title: "Aus einer Mühle gewachsen",
      text: "Was 1938 als Mühle mit Sägewerk begann, führt Familie Riedmann heute als Campingplatz weiter.",
      image: { src: `${IMG}/gallery-080f544d1e.webp`, alt: "Historische Aufnahme der alten Mühle und Säge am Bach — Ursprung von Camping Rudi" },
    },
  ],

  usps: [
    "Direkt am Lech",
    "1000 m Höhenlage",
    "120 km Loipe im Winter",
    "Kostenloses WLAN",
    "Täglicher Brötchenservice",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Darauf ist am Lech Verlass",
    headingEmphasis: "am Lech",
    intro:
      "Familie Riedmann führt den Platz seit Jahrzehnten persönlich — 0,8 Hektar ebene Wiese zwischen Bach und Lech, gepflegte Sanitäranlagen und klare Bergluft auf 1000 Metern Höhe.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/gallery-89bd7d6d42.webp`, alt: "Luftaufnahme von Camping Rudi am Lech, umgeben von Wald" },
  },

  camping: {
    heading: "Camping zwischen Bach und Lech",
    intro:
      "Ebenes Wiesengelände mit 38 Touristenplätzen, Dauercamper-Stellplätzen und einer Zeltwiese — dazu alles, was den Campingtag leicht macht.",
    features: [
      {
        title: "Ebene Wiesenplätze",
        text: "Gepflegte, ebene Stellplätze auf der Wiese, rund 70 bis 85 m² groß und mit Strom über CEE-Anschluss.",
        image: { src: `${IMG}/gallery-ef3286e3a7.webp`, alt: "Übersicht über die Stellplätze von Camping Rudi mit Bergblick im Herbst" },
      },
      {
        title: "Stellplätze mit Bergblick",
        text: "Aufwachen mit Blick auf die Lechtaler und Allgäuer Alpen — die Gipfel stehen direkt über dem Platz.",
        image: { src: `${IMG}/gallery-c94dc8969e.webp`, alt: "Wohnmobil auf der Wiese vor verschneiten Berggipfeln" },
      },
      {
        title: "Zeltwiese am Fluss",
        text: "Freie Platzwahl auf der Zeltwiese, der Lech rauscht gleich nebenan — Strom je nach Auslastung möglich.",
        image: { src: `${IMG}/gallery-5d679f11d9.webp`, alt: "Zelte und Wohnwagen auf der Wiese am Lech" },
      },
      {
        title: "Klares Bergwasser",
        text: "Der Platz liegt zwischen einem Bach und dem Lech; das Leitungswasser ist frisch und trinkbar.",
        image: { src: `${IMG}/gallery-0bee7204c9.webp`, alt: "Klarer Bach mit Holzsteg neben dem Campingplatz" },
      },
      {
        title: "Lange Sommerabende",
        text: "Geranien am Haus, Bergblick bis zum Sonnenuntergang und ab 23 Uhr Nachtruhe am ganzen Platz.",
        image: { src: `${IMG}/gallery-536e6cd599.webp`, alt: "Wohnmobile und Wohnwagen auf den grünen Wiesenstellplätzen von Camping Rudi im Sommer" },
      },
      {
        title: "Camping mit Tradition",
        text: "Vom Oldtimer-Gespann bis zum modernen Wohnmobil — hier hat entspanntes Camping lange Tradition.",
        image: { src: `${IMG}/gallery-53aee566b8.webp`, alt: "Oldtimer mit kleinem Wohnanhänger unter Bäumen am Platz" },
      },
    ],
  },

  mobilheime: {
    heading: "Unsere zwei Holzhütten",
    intro:
      "Zwei urige Holzhütten aus Massivholz, beheizt und mit kleiner Kochnische — Decken und Geschirr bringst du selbst mit, Vermietung ab drei Nächten.",
    items: [
      {
        name: "Holzhütte klein",
        kind: "bis 2 Personen",
        text: "Zwei Betten, Mini-Kühlschrank, Heizung und Kochplatte — gemütlich für bis zu zwei Personen.",
        image: { src: `${IMG}/gallery-8f4ef2713e.webp`, alt: "Gemütliche Holzhütte mit zwei Betten unter dem Giebel" },
        priceFrom: 30,
        features: ["2 Betten 80×200 cm", "Mini-Kühlschrank", "Heizung & Kochplatte"],
      },
      {
        name: "Holzhütte groß",
        kind: "bis 4 Personen",
        text: "Zwei Stockbetten, Kühlschrank, Heizung und Doppel-Kochplatte — Platz für bis zu vier Personen.",
        image: { src: `${IMG}/gallery-97debd942b.webp`, alt: "Stockbett mit roter Bettwäsche in der großen Holzhütte" },
        priceFrom: 45,
        features: ["2 Stockbetten 90×200 cm", "Kühlschrank", "Doppel-Kochplatte", "Heizung"],
      },
    ],
  },

  aktivitaeten: {
    heading: "Berge, Fluss und Loipe",
    intro:
      "Wandern, Radeln, Kanusport und im Winter Langlauf — das Lechtal mit seinen Bergen liegt direkt vor dem Vorzelt.",
    items: [
      {
        title: "Der wilde Lech",
        text: "Die Ein- und Ausstiegsstelle für Boote gehört zum Platz — der Lech ist ideal für Kanu und Kajak.",
        image: { src: `${IMG}/gallery-671b77e48f.webp`, alt: "Schlauchboot auf dem türkisen Lech vor Bergkulisse" },
      },
      {
        title: "Wandern & Hochtouren",
        text: "Spaziergänge, Hüttenwanderungen und Hochtouren in den Lechtaler und Allgäuer Alpen.",
        image: { src: `${IMG}/gallery-95e5252dac.webp`, alt: "Berggipfel in den Lechtaler Alpen im Abendlicht, umhüllt von Wolken" },
      },
      {
        title: "Winter & Langlauf",
        text: "Rund 120 km Loipe führen am Platz vorbei, dazu Skilifte und Naturrodelbahnen ringsum.",
        image: { src: `${IMG}/gallery-aceeb6aa61.webp`, alt: "Verschneiter Campingplatz vor sonnigem Berggipfel" },
      },
    ],
  },

  anreise: {
    heading: "Anfahrt ins Lechtal",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die Fernpassstraße und weiter auf der B198 ins Lechtal — die Zufahrt liegt bei der Kirche in Häselgehr.",
      },
      {
        title: "Mit Bahn & Bus",
        text: "Nächster größerer Bahnhof ist Reutte in Tirol; weiter mit dem Linienbus, die Bushaltestelle liegt rund 900 m vom Platz.",
      },
    ],
  },

  galerie: {
    heading: "Das Lechtal in Bildern",
    headingEmphasis: "Lechtal",
    intro:
      "Vom türkisen Lech über die Wiesenplätze bis zu den verschneiten Gipfeln — ein paar Eindrücke von Camping Rudi.",
    tag: "Sommer & Winter",
    moreCount: 20,
    images: [
      { src: `${IMG}/gallery-58c7ef1f95.webp`, alt: "Kochnische einer Holzhütte bei Camping Rudi" },
      { src: `${IMG}/gallery-56a28c7931.webp`, alt: "Kajak- und Schlauchboottour auf dem türkisen Lech vor Bergkulisse" },
      { src: `${IMG}/gallery-d6bbe5c444.webp`, alt: "Holzhütte im Winter bei Camping Rudi" },
      { src: `${IMG}/gallery-8bf3cb3580.webp`, alt: "Wildwasserfahrt auf dem Lech bei Häselgehr" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am Lech",
    headingEmphasis: "am Lech",
    intro:
      "Wähle Zeitraum und Personen — Familie Riedmann meldet sich persönlich mit deiner Verfügbarkeit. Holzhütten ab drei Nächten.",
    pricesArePlaceholder: false,
    priceNote:
      "Holzhütten: Grundpreis pro Tag zzgl. Personengebühr, Strom und Umweltabgabe · Stell- und Zeltplatzpreise laut aktueller Preisliste · Vermietung ab 3 Nächten.",
    highlight: {
      title: "Boote starten am Platz",
      text: "Die Ein- und Ausstiegsstelle für Boote auf dem Lech gehört zum Campingplatz.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz" },
      { id: "zelt", label: "Zeltplatz" },
      { id: "huette-klein", label: "Holzhütte klein", perNight: 30 },
      { id: "huette-gross", label: "Holzhütte groß", perNight: 45 },
    ],
  },

  kontakt: {
    tel: "+43 676 7394924",
    telHref: "tel:+436767394924",
    mail: "info@lechtal-camping-rudi.at",
    adresse: "Luxnach 122 · 6651 Häselgehr · Tirol",
    coords: { lat: 47.316364, lng: 10.499938 },
  },

  languages: ["DE"],

  nav: [
    {
      label: "Camping",
      href: "#camping",
      children: [
        { label: "Stellplätze", href: "#camping" },
        { label: "Zeltwiese", href: "#camping" },
      ],
    },
    { label: "Holzhütten", href: "#mobilheime" },
    { label: "Aktiv", href: "#aktivitaeten" },
    {
      label: "Preise & Lage",
      href: "#booking",
      children: [
        { label: "Preise", href: "#booking" },
        { label: "Anreise", href: "#anreise" },
      ],
    },
  ],
};

export default lechtalCampingRudi;
