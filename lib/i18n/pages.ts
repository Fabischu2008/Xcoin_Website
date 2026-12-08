import type { Locale } from "@/lib/i18n/config"

export type FaqItem = { q: string; a: string }
export type FaqGroup = { category: string; items: FaqItem[] }

const enFaq: FaqGroup[] = [
  {
    category: "The token",
    items: [
      {
        q: "Can I buy XXX Tokens on this website today?",
        a: "No. There is no live sale. The only action on this website is the waitlist. A sale, if it opens, will be announced separately and may have to follow applicable law.",
      },
      {
        q: "What is the price of an XXX Token?",
        a: "The planned price is EUR 10 per XXX Token. That is the price of the pre-launch token. It is not a promise that Xcoin will trade at EUR 10, or at any other price, after launch.",
      },
      {
        q: "How does redemption work?",
        a: "At DAG launch, 1 XXX Token is intended to redeem for 1 Xcoin. The ratio is 1:1. Redemption is not a guarantee of market value, liquidity, or that a launch will happen on a given date.",
      },
      {
        q: "Which network does the XXX Token use?",
        a: "The XXX Token is planned on Solana. A Solana wallet such as Phantom is the kind of wallet you would use.",
      },
      {
        q: "What is the funding goal?",
        a: "The funding goal is EUR 6 million. Reaching or missing that goal does not by itself determine the future market price.",
      },
    ],
  },
  {
    category: "The network",
    items: [
      {
        q: "What is Xcoin?",
        a: "Xcoin is the placeholder name, used until shortly before launch, for a cryptocurrency designed to be private by default, with optional view keys, DAG+ consensus, zk-STARKs, and post-quantum signatures. The supply is 21 million coins, created at genesis. There is no mining and no staking. Validators earn transaction fees only.",
      },
      {
        q: "Is the name Xcoin final?",
        a: "No. The whitepaper treats “Xcoin” as a placeholder name that can change shortly before launch.",
      },
      {
        q: "Will Xcoin replace Bitcoin?",
        a: "No. The site compares design choices — privacy by default, no mining, a fixed genesis supply, post-quantum signatures — with proof-of-work systems such as Bitcoin. A comparison is not a forecast that one asset will replace another.",
      },
      {
        q: "Do validators stake coins or receive new coins?",
        a: "No. Validators do not mine and do not earn staking rewards. They earn transaction fees only. The 21 million Xcoins are created at genesis.",
      },
      {
        q: "What did older pages mean by AES-512?",
        a: "There is no standardized AES-512. AES, as specified by NIST, is AES-128, AES-192, or AES-256. Where this project needs symmetric encryption, the accurate description is AES-256-GCM, together with post-quantum signatures and zk-STARKs. The older AES-512 wording was incorrect.",
      },
    ],
  },
  {
    category: "Risk",
    items: [
      {
        q: "Can I lose money?",
        a: "Yes. Crypto assets are highly risky. You can lose all of the money you commit. Nothing on this website is investment, legal, or tax advice.",
      },
      {
        q: "Does privacy by default mean a sale has no identity checks?",
        a: "The protocol is designed so transactions are private unless the holder shares a view key. A future sale of tokens can still be subject to identity, sanctions, or consumer-law checks. Advertising a sale as free of identity checks is not a promise this site makes.",
      },
      {
        q: "Is there a listed market price target?",
        a: "No. This website does not predict a future price and does not promise a return. Any earlier wording about prices rising above a target, an exponential surge, or a risk-free entry price is withdrawn.",
      },
    ],
  },
]

const deFaq: FaqGroup[] = [
  {
    category: "Der Token",
    items: [
      {
        q: "Kann ich auf dieser Website heute XXX Token kaufen?",
        a: "Nein. Es gibt keinen laufenden Verkauf. Auf dieser Website können Sie sich nur auf die Warteliste setzen. Ob und wann ein Verkauf beginnt, wird gesondert mitgeteilt und kann gesetzlichen Pflichten unterliegen.",
      },
      {
        q: "Was kostet ein XXX Token?",
        a: "Der geplante Preis beträgt 10 Euro je XXX Token. Das ist der Preis des Vorab-Tokens. Es ist keine Zusage, dass Xcoin nach dem Start zu 10 Euro oder zu irgendeinem anderen Kurs gehandelt wird.",
      },
      {
        q: "Wie funktioniert die Einlösung?",
        a: "Zum Start des DAG soll 1 XXX Token in 1 Xcoin eingelöst werden. Das Verhältnis ist 1:1. Die Einlösung ist keine Garantie für einen Marktwert, für Handelbarkeit oder dafür, dass ein Start an einem bestimmten Datum stattfindet.",
      },
      {
        q: "In welchem Netzwerk liegt der XXX Token?",
        a: "Der XXX Token ist auf Solana geplant. Dafür eignet sich eine Solana-Wallet, zum Beispiel Phantom.",
      },
      {
        q: "Wie hoch ist das Finanzierungsziel?",
        a: "Das Finanzierungsziel beträgt 6 Millionen Euro. Ob es erreicht wird, legt nicht den späteren Marktpreis fest.",
      },
    ],
  },
  {
    category: "Das Netzwerk",
    items: [
      {
        q: "Was ist Xcoin?",
        a: "Xcoin ist der Platzhaltername bis kurz vor dem Start für eine Kryptowährung, die privat voreingestellt sein soll, mit optionalen View Keys, DAG+-Konsens, zk-STARKs und post-quanten Signaturen. Die Menge beträgt 21 Millionen Münzen und entsteht beim Genesis. Es gibt kein Mining und kein Staking. Validatoren erhalten nur Transaktionsgebühren.",
      },
      {
        q: "Ist der Name Xcoin endgültig?",
        a: "Nein. Das Whitepaper behandelt „Xcoin“ als Platzhalternamen, der sich kurz vor dem Start noch ändern kann.",
      },
      {
        q: "Ersetzt Xcoin Bitcoin?",
        a: "Nein. Die Website vergleicht Entwurfseigenschaften — Privatsphäre als Voreinstellung, kein Mining, feste Genesis-Menge, post-quanten Signaturen — mit Proof-of-Work-Systemen wie Bitcoin. Ein Vergleich ist keine Prognose, dass ein Asset ein anderes ersetzt.",
      },
      {
        q: "Staken Validatoren Münzen oder erhalten sie neue Münzen?",
        a: "Nein. Validatoren minen nicht und erhalten keine Staking-Belohnungen. Sie verdienen nur Transaktionsgebühren. Die 21 Millionen Xcoins entstehen beim Genesis.",
      },
      {
        q: "Was meinten ältere Seiten mit AES-512?",
        a: "Ein standardisiertes AES-512 gibt es nicht. AES nach NIST ist AES-128, AES-192 oder AES-256. Wo dieses Projekt symmetrische Verschlüsselung braucht, ist die zutreffende Bezeichnung AES-256-GCM, zusammen mit post-quanten Signaturen und zk-STARKs. Die ältere Formulierung AES-512 war fachlich falsch.",
      },
    ],
  },
  {
    category: "Risiko",
    items: [
      {
        q: "Kann ich Geld verlieren?",
        a: "Ja. Krypto-Assets sind hochriskant. Sie können das eingesetzte Geld vollständig verlieren. Nichts auf dieser Website ist Anlage-, Rechts- oder Steuerberatung.",
      },
      {
        q: "Heißt Privatsphäre als Voreinstellung, dass ein Verkauf ohne Identitätsprüfung stattfindet?",
        a: "Das Protokoll soll Transaktionen verbergen, solange der Inhaber keinen View Key teilt. Ein späterer Token-Verkauf kann trotzdem Identitäts-, Sanktions- oder Verbraucherschutzprüfungen unterliegen. Ein Verkauf ohne Identitätsprüfung wird hier nicht versprochen.",
      },
      {
        q: "Gibt es ein Kursziel?",
        a: "Nein. Diese Website sagt keinen künftigen Preis voraus und verspricht keine Rendite. Ältere Formulierungen über einen Anstieg über ein Ziel, einen exponentiellen Preissprung oder einen risikofreien Einstieg gelten nicht mehr.",
      },
    ],
  },
]

export const faqByLocale: Record<Locale, FaqGroup[]> = { en: enFaq, de: deFaq }

export const pageCopy = {
  en: {
    home: {
      metaTitle: "Xcoin — private, quantum-safe cryptocurrency",
      metaDescription:
        "Pre-launch site for a private, quantum-safe cryptocurrency. Fixed supply of 21 million coins, created at genesis, no mining. Join the waitlist.",
      kicker: "Pre-launch",
      title: "A private, quantum-safe cryptocurrency. Fixed supply of 21 million. No mining.",
      sub: "Transactions are private by default, with optional view keys. All 21 million Xcoins are created at genesis. Validators earn transaction fees only — there is no staking.",
      learn: "Learn",
      validator: "Become a validator",
      factsTitle: "Facts used on this site",
      facts: [
        { label: "Supply", value: "21 million Xcoins, created at genesis" },
        { label: "XXX Token", value: "EUR 10, planned on Solana" },
        { label: "Redemption", value: "1 XXX Token = 1 Xcoin at DAG launch" },
        { label: "Funding goal", value: "EUR 6 million" },
      ],
      stepsTitle: "How to get Xcoin",
      steps: [
        "Join the waitlist. Nothing is for sale yet.",
        "Prepare a Solana wallet, for example Phantom.",
        "If a sale opens, the planned price is EUR 10 per XXX Token.",
        "At DAG launch, redemption is 1:1 for Xcoin.",
      ],
      stepsLink: "Read the full steps and the risk questions",
      communityTitle: "Community",
      communityBody:
        "There is no public network yet, and this site does not publish customer quotes. Follow the project channels when the official profiles are announced. The links below are placeholders.",
    },
    howto: {
      metaTitle: "How to get Xcoin",
      metaDescription:
        "Waitlist, a Solana wallet, the planned XXX Token sale at EUR 10, and 1:1 redemption at DAG launch. Includes the risks.",
      title: "How to get Xcoin",
      intro: "There is no sale on this website. These are the steps for when a sale exists, and the risks that apply either way.",
      steps: [
        { title: "Join the waitlist", body: "Leave your email and consent to be contacted. That does not reserve a token and it does not lock a price." },
        { title: "Set up a Solana wallet", body: "XXX Tokens are planned on Solana. A wallet such as Phantom can hold Solana tokens. You alone keep the recovery phrase. Lost keys cannot be restored by this website." },
        { title: "Buy only if a sale actually opens", body: "The planned price is EUR 10 per XXX Token. Until an official sale is announced, do not send crypto to an address you saw elsewhere." },
        { title: "Redeem 1:1 at DAG launch", body: "1 XXX Token is intended to redeem for 1 Xcoin when the DAG launches. The market price after that is not fixed and can go to zero." },
      ],
      riskTitle: "Risks, in plain language",
    },
    legal: {
      metaTitle: "Terms",
      metaDescription: "Terms for using the Xcoin website. No public sale is open. Crypto assets can go to zero.",
      title: "Terms",
      updated: "8 December 2026",
      sections: [
        { title: "No offer", body: "This website is information about a pre-launch project. It is not an offer to sell a token, a security, or any other financial instrument, and it is not a solicitation to buy one. No checkout, wallet connect, or payment address on these pages can complete a purchase." },
        { title: "Intended token terms", body: "If a sale of XXX Tokens opens later, the terms published with that sale apply. The figures currently described are: price EUR 10 per XXX Token, network Solana, redemption 1 XXX Token for 1 Xcoin at DAG launch, and a funding goal of EUR 6 million. Those figures can change before a sale and are not a prospectus." },
        { title: "Name", body: "“Xcoin” is a placeholder name until shortly before launch, as stated in the whitepaper." },
        { title: "Risk", body: "Crypto assets are highly risky. You can lose all of the money you commit. Past prices of other assets say nothing about this project. This website is not investment, legal, or tax advice." },
        { title: "Your responsibilities", body: "You are responsible for complying with the laws that apply to you, including any future identity or sanctions checks. Do not use the site to break the law." },
        { title: "No warranty on the network", body: "The network is not live. Features described here, including privacy, throughput, and launch timing, can change or never ship. There is no warranty that the mainnet, the redemption, or a market will exist." },
        { title: "Site content", body: "Article pages may still be in English while the interface is available in German. If a sentence conflicts with these terms or with the privacy policy, these terms and the privacy policy win." },
        { title: "Liability and law", body: "[PLACEHOLDER: governing law, venue, and the legal entity that operates this site]. Mandatory consumer rights, where they apply, are unaffected. The operator’s name and address are the fields on the legal notice, once they are filled in." },
      ],
    },
    impressum: {
      metaTitle: "Legal notice",
      metaDescription: "Legal notice (Impressum). Operator details are marked as placeholders and must be completed before publication.",
      title: "Legal notice (Impressum)",
      intro: "German law requires a provider identification for many websites. The fields below are empty on purpose. Do not treat them as real contact details.",
    },
    privacy: {
      metaTitle: "Privacy policy",
      metaDescription: "Privacy policy for the Xcoin website and the waitlist. Operator details are placeholders.",
      title: "Privacy policy",
      updated: "8 December 2026",
    },
  },
  de: {
    home: {
      metaTitle: "Xcoin — private, quantensichere Kryptowährung",
      metaDescription:
        "Vor dem Start: eine private, quantensichere Kryptowährung. Feste Menge von 21 Millionen Münzen, erzeugt beim Genesis, ohne Mining. Zur Warteliste.",
      kicker: "Vor dem Start",
      title: "Eine private, quantensichere Kryptowährung. Feste Menge von 21 Millionen. Kein Mining.",
      sub: "Transaktionen sind privat voreingestellt, mit optionalen View Keys. Alle 21 Millionen Xcoins entstehen beim Genesis. Validatoren erhalten nur Transaktionsgebühren — es gibt kein Staking.",
      learn: "Mehr erfahren",
      validator: "Validator werden",
      factsTitle: "Fakten auf dieser Website",
      facts: [
        { label: "Menge", value: "21 Millionen Xcoins, erzeugt beim Genesis" },
        { label: "XXX Token", value: "10 Euro, geplant auf Solana" },
        { label: "Einlösung", value: "1 XXX Token = 1 Xcoin zum DAG-Start" },
        { label: "Finanzierungsziel", value: "6 Millionen Euro" },
      ],
      stepsTitle: "So erhalten Sie Xcoin",
      steps: [
        "Setzen Sie sich auf die Warteliste. Es wird noch nichts verkauft.",
        "Richten Sie eine Solana-Wallet ein, zum Beispiel Phantom.",
        "Falls ein Verkauf beginnt, ist der geplante Preis 10 Euro je XXX Token.",
        "Zum DAG-Start ist die Einlösung 1:1 in Xcoin.",
      ],
      stepsLink: "Alle Schritte und die Risikofragen lesen",
      communityTitle: "Community",
      communityBody:
        "Es gibt noch kein öffentliches Netzwerk, und diese Website zeigt keine Kundenstimmen. Die Projektkanäle folgen, sobald die offiziellen Profile feststehen. Die Links unten sind Platzhalter.",
    },
    howto: {
      metaTitle: "So erhalten Sie Xcoin",
      metaDescription:
        "Warteliste, Solana-Wallet, geplanter XXX-Token-Verkauf zu 10 Euro und Einlösung 1:1 zum DAG-Start. Mit Risiken.",
      title: "So erhalten Sie Xcoin",
      intro: "Auf dieser Website findet kein Verkauf statt. Das sind die Schritte für den Fall, dass ein Verkauf beginnt, und die Risiken, die so oder so gelten.",
      steps: [
        { title: "Auf die Warteliste", body: "Hinterlassen Sie Ihre E-Mail und willigen Sie in die Kontaktaufnahme ein. Das reserviert keinen Token und friert keinen Preis ein." },
        { title: "Solana-Wallet einrichten", body: "XXX Token sind auf Solana geplant. Eine Wallet wie Phantom kann Solana-Token halten. Die Wiederherstellungsphrase bleibt bei Ihnen. Verlorene Schlüssel kann diese Website nicht ersetzen." },
        { title: "Nur kaufen, wenn ein Verkauf wirklich offen ist", body: "Der geplante Preis beträgt 10 Euro je XXX Token. Bis ein offizieller Verkauf angekündigt ist, senden Sie keine Krypto an eine Adresse, die Sie anderswo gesehen haben." },
        { title: "Zum DAG-Start 1:1 einlösen", body: "1 XXX Token soll zum Start des DAG in 1 Xcoin eingelöst werden. Der Marktpreis danach ist nicht festgelegt und kann auf null fallen." },
      ],
      riskTitle: "Risiken, in Klartext",
    },
    legal: {
      metaTitle: "Nutzungsbedingungen",
      metaDescription: "Nutzungsbedingungen der Xcoin-Website. Es ist kein öffentlicher Verkauf geöffnet. Krypto-Assets können auf null fallen.",
      title: "Nutzungsbedingungen",
      updated: "8. Dezember 2026",
      sections: [
        { title: "Kein Angebot", body: "Diese Website informiert über ein Projekt vor dem Start. Sie ist kein Angebot zum Verkauf eines Tokens, eines Wertpapiers oder eines anderen Finanzinstruments und keine Aufforderung zum Kauf. Kein Formular, keine Wallet-Verbindung und keine Zahlungsadresse auf diesen Seiten schließt einen Kauf ab." },
        { title: "Beabsichtigte Token-Konditionen", body: "Falls später ein Verkauf von XXX Token beginnt, gelten die dann veröffentlichten Bedingungen. Derzeit beschrieben sind: Preis 10 Euro je XXX Token, Netzwerk Solana, Einlösung von 1 XXX Token in 1 Xcoin zum DAG-Start und ein Finanzierungsziel von 6 Millionen Euro. Diese Angaben können sich vor einem Verkauf ändern und sind kein Prospekt." },
        { title: "Name", body: "„Xcoin“ ist bis kurz vor dem Start ein Platzhaltername, wie im Whitepaper beschrieben." },
        { title: "Risiko", body: "Krypto-Assets sind hochriskant. Sie können das eingesetzte Geld vollständig verlieren. Frühere Kurse anderer Assets sagen nichts über dieses Projekt. Diese Website ist keine Anlage-, Rechts- oder Steuerberatung." },
        { title: "Ihre Pflichten", body: "Sie sind dafür verantwortlich, die für Sie geltenden Gesetze einzuhalten, einschließlich späterer Identitäts- oder Sanktionsprüfungen. Nutzen Sie die Website nicht, um gegen Recht zu verstoßen." },
        { title: "Keine Zusage zum Netzwerk", body: "Das Netzwerk ist nicht live. Beschriebene Eigenschaften, einschließlich Privatsphäre, Durchsatz und Startzeitpunkt, können sich ändern oder nie erscheinen. Es gibt keine Gewähr, dass ein Mainnet, die Einlösung oder ein Markt entstehen." },
        { title: "Inhalte", body: "Viele Fachartikel sind vorerst nur auf Englisch, während Navigation, Startseite, Warteliste, Anleitung, FAQ und die Rechtsseiten auch auf Deutsch vorliegen. Widerspricht ein Satz diesen Bedingungen oder der Datenschutzerklärung, gelten diese Bedingungen und die Datenschutzerklärung." },
        { title: "Haftung und Recht", body: "[PLACEHOLDER: anwendbares Recht, Gerichtsstand und das Unternehmen, das diese Website betreibt]. Zwingende Verbraucherrechte bleiben unberührt, soweit sie gelten. Name und Anschrift des Anbieters stehen im Impressum, sobald die Felder ausgefüllt sind." },
      ],
    },
    impressum: {
      metaTitle: "Impressum",
      metaDescription: "Impressum. Anbieterangaben sind als Platzhalter markiert und müssen vor der Veröffentlichung ergänzt werden.",
      title: "Impressum",
      intro: "Für viele Websites schreibt deutsches Recht eine Anbieterkennzeichnung vor. Die folgenden Felder sind absichtlich leer. Sie sind keine echten Kontaktdaten.",
    },
    privacy: {
      metaTitle: "Datenschutzerklärung",
      metaDescription: "Datenschutzerklärung für die Xcoin-Website und die Warteliste. Anbieterangaben sind Platzhalter.",
      title: "Datenschutzerklärung",
      updated: "8. Dezember 2026",
    },
  },
} as const
