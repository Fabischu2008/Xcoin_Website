import type { Locale } from "@/lib/i18n/config"

export type NavGroup = {
  label: string
  href: string
  children: { label: string; href: string }[]
}

export const ui = {
  en: {
    nav: [
      {
        label: "Learn",
        href: "/learning",
        children: [
          { label: "Learning center", href: "/learning" },
          { label: "How to get Xcoin", href: "/how-to-get-xcoin" },
          { label: "Overview", href: "/overview" },
          { label: "Docs", href: "/docs" },
          { label: "FAQ", href: "/faq" },
        ],
      },
      {
        label: "Build",
        href: "/develop",
        children: [
          { label: "Develop", href: "/develop" },
          { label: "Become a validator", href: "/validator" },
          { label: "Validator application", href: "/validator-application" },
        ],
      },
      {
        label: "Participate",
        href: "/community",
        children: [
          { label: "Use", href: "/use" },
          { label: "Funding", href: "/fund" },
          { label: "Crowdfunding", href: "/crowdfunding" },
          { label: "Community", href: "/community" },
        ],
      },
    ] satisfies NavGroup[],
    cta: "Join the waitlist",
    ctaShort: "Waitlist",
    language: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    risk: "Crypto assets are highly risky. You can lose everything you commit. This is not investment, legal, or tax advice.",
    riskShort: "High risk. Total loss possible. Not advice.",
    footerBlurb: "A private, quantum-safe cryptocurrency. Fixed supply of 21 million. No mining.",
    footerBanner: "Privacy is power.",
    footerColumns: {
      product: "Product",
      resources: "Resources",
      legal: "Legal",
    },
    footerProduct: [
      { label: "Overview", href: "/overview" },
      { label: "How to get Xcoin", href: "/how-to-get-xcoin" },
      { label: "Use", href: "/use" },
      { label: "Develop", href: "/develop" },
    ],
    footerResources: [
      { label: "Docs", href: "/docs" },
      { label: "Learning", href: "/learning" },
      { label: "FAQ", href: "/faq" },
      { label: "Community", href: "/community" },
    ],
    footerLegal: [
      { label: "Legal notice", href: "/impressum" },
      { label: "Privacy policy", href: "/datenschutz" },
      { label: "Terms", href: "/legal" },
    ],
    socialTodo: "Placeholder links. Official profiles are not published yet.",
    waitlist: {
      title: "Join the waitlist",
      intro: "There is no public sale yet. Leave your email and we will tell you when a sale of XXX Tokens is actually open. The planned price is EUR 10 per XXX Token, redeemed 1:1 for one Xcoin at DAG launch.",
      email: "Email address",
      consent: "I agree that my email address is stored so I can be contacted about the Xcoin waitlist. I have read the privacy policy. I can withdraw this consent at any time.",
      submit: "Join the waitlist",
      sending: "Sending…",
      success: "You are on the waitlist. We stored your address with the consent you just gave.",
      confirmSent: "Check your inbox and confirm the address. Until you do, the signup stays pending.",
      already: "This email is already on the waitlist.",
      invalid: "Enter a valid email address and accept the privacy notice.",
      rate: "Too many attempts. Please wait and try again.",
      error: "We could not store the signup. Try again later.",
      honeypot: "Website",
    },
  },
  de: {
    nav: [
      {
        label: "Lernen",
        href: "/learning",
        children: [
          { label: "Lernzentrum", href: "/learning" },
          { label: "So erhalten Sie Xcoin", href: "/how-to-get-xcoin" },
          { label: "Überblick", href: "/overview" },
          { label: "Dokumentation", href: "/docs" },
          { label: "FAQ", href: "/faq" },
        ],
      },
      {
        label: "Mitbauen",
        href: "/develop",
        children: [
          { label: "Entwickeln", href: "/develop" },
          { label: "Validator werden", href: "/validator" },
          { label: "Validator-Bewerbung", href: "/validator-application" },
        ],
      },
      {
        label: "Mitmachen",
        href: "/community",
        children: [
          { label: "Nutzen", href: "/use" },
          { label: "Finanzierung", href: "/fund" },
          { label: "Crowdfunding", href: "/crowdfunding" },
          { label: "Community", href: "/community" },
        ],
      },
    ] satisfies NavGroup[],
    cta: "Auf die Warteliste",
    ctaShort: "Warteliste",
    language: "Sprache",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    menu: "Menü",
    risk: "Krypto-Assets sind hochriskant. Ein Totalverlust ist möglich. Das ist keine Anlage-, Rechts- oder Steuerberatung.",
    riskShort: "Hohes Risiko. Totalverlust möglich. Keine Beratung.",
    footerBlurb: "Eine private, quantensichere Kryptowährung. Feste Menge von 21 Millionen. Kein Mining.",
    footerBanner: "Privatsphäre ist Macht.",
    footerColumns: {
      product: "Produkt",
      resources: "Wissen",
      legal: "Rechtliches",
    },
    footerProduct: [
      { label: "Überblick", href: "/overview" },
      { label: "So erhalten Sie Xcoin", href: "/how-to-get-xcoin" },
      { label: "Nutzen", href: "/use" },
      { label: "Entwickeln", href: "/develop" },
    ],
    footerResources: [
      { label: "Dokumentation", href: "/docs" },
      { label: "Lernzentrum", href: "/learning" },
      { label: "FAQ", href: "/faq" },
      { label: "Community", href: "/community" },
    ],
    footerLegal: [
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
      { label: "Nutzungsbedingungen", href: "/legal" },
    ],
    socialTodo: "Platzhalter-Links. Offizielle Profile sind noch nicht veröffentlicht.",
    waitlist: {
      title: "Auf die Warteliste",
      intro: "Es gibt noch keinen öffentlichen Verkauf. Hinterlassen Sie Ihre E-Mail, wenn Sie erfahren möchten, sobald ein Verkauf von XXX Token tatsächlich geöffnet ist. Der geplante Preis beträgt 10 Euro je XXX Token, einlösbar 1:1 in einen Xcoin zum DAG-Start.",
      email: "E-Mail-Adresse",
      consent: "Ich willige ein, dass meine E-Mail-Adresse gespeichert wird, um mich zur Xcoin-Warteliste zu kontaktieren. Ich habe die Datenschutzerklärung gelesen. Ich kann diese Einwilligung jederzeit widerrufen.",
      submit: "Auf die Warteliste setzen",
      sending: "Wird gesendet…",
      success: "Sie stehen auf der Warteliste. Wir haben Ihre Adresse mit der soeben erteilten Einwilligung gespeichert.",
      confirmSent: "Bitte prüfen Sie Ihr Postfach und bestätigen Sie die Adresse. Bis dahin bleibt die Anmeldung unbestätigt.",
      already: "Diese E-Mail steht bereits auf der Warteliste.",
      invalid: "Bitte geben Sie eine gültige E-Mail an und akzeptieren Sie den Hinweis zum Datenschutz.",
      rate: "Zu viele Versuche. Bitte warten Sie und versuchen Sie es erneut.",
      error: "Die Anmeldung konnte nicht gespeichert werden. Bitte später erneut versuchen.",
      honeypot: "Website",
    },
  },
} as const

export function getUi(locale: Locale) {
  return ui[locale]
}
