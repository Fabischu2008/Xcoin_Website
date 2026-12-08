import { notFound } from "next/navigation"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { pageCopy } from "@/lib/i18n/pages"
import { pageMetadata } from "@/lib/seo"

const sections = {
  en: [
    ["Controller", "The controller of this website is [PLACEHOLDER: legal name, address, and email]. Until that field is filled in, do not treat any personal name on the project as the legal controller."],
    ["What this policy covers", "This policy describes the marketing website, including the waitlist, the contact form, and the validator application. It does not describe a live blockchain, because none is operating here."],
    ["Waitlist data", "If you join the waitlist we store: email address, language (en or de), the time of consent, the consent text shown to you, a privacy-policy version, a confirmation token, whether and when you confirmed, an optional source path, and a SHA-256 hash of your IP address mixed with a server-side salt. We do not store the raw IP in the database. The legal basis is your consent (GDPR Art. 6 (1)(a))."],
    ["Double opt-in", "The database is prepared for double opt-in. When the operator turns that on and email delivery is configured, the address stays unconfirmed until you open the link. Until then, a signup can be stored as confirmed so the list is usable. You can ask for deletion using the contact email in the legal notice once it exists."],
    ["Contact form and validator applications", "Name, email, message, and the validator fields you submit are stored in the same database so the operator can reply. The legal basis is steps prior to a contract or the operator’s legitimate interest in reading the request (GDPR Art. 6 (1)(b) or (f)), depending on the request."],
    ["Purpose", "Waitlist data is used only to tell you if a sale or a network update is announced. It is not sold. It is not used to profile you for advertising networks."],
    ["Retention", "[PLACEHOLDER: how long waitlist, contact, and application records are kept, and when they are deleted]."],
    ["Processors", "[PLACEHOLDER: name and address of the host, the database provider, and the email provider]. The site can be deployed on Vercel and can use Vercel Web Analytics. If analytics is enabled, Vercel may process technical request data. Confirm the current processors before you publish this page."],
    ["Cookies", "The pages themselves do not set a marketing cookie. A host or analytics tool may set a technical cookie. [PLACEHOLDER: list of cookies, purpose, and duration]."],
    ["Your rights", "You can request access, correction, deletion, restriction, and a copy of your data, and you can withdraw consent. Withdrawal does not affect processing that happened before the withdrawal. You can lodge a complaint with a supervisory authority. [PLACEHOLDER: the authority that is responsible, for example the one at the operator’s seat]."],
    ["Required fields", "The waitlist cannot be stored without an email and the consent checkbox. The other forms cannot be stored without the fields marked required."],
  ],
  de: [
    ["Verantwortlicher", "Verantwortlicher für diese Website ist [PLACEHOLDER: rechtlicher Name, Anschrift und E-Mail]. Solange das Feld leer ist, ist kein Personenname auf der Projektseite als Verantwortlicher zu verstehen."],
    ["Worum es geht", "Diese Erklärung beschreibt die Marketing-Website, einschließlich Warteliste, Kontaktformular und Validator-Bewerbung. Sie beschreibt keine laufende Blockchain, weil hier keine betrieben wird."],
    ["Daten der Warteliste", "Wenn Sie sich eintragen, speichern wir: E-Mail-Adresse, Sprache (en oder de), Zeitpunkt der Einwilligung, den angezeigten Einwilligungstext, eine Versionskennung der Datenschutzerklärung, ein Bestätigungstoken, ob und wann Sie bestätigt haben, optional den Seitenpfad sowie einen SHA-256-Hash Ihrer IP-Adresse mit einem serverseitigen Salt. Die IP-Adresse selbst liegt nicht in der Datenbank. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)."],
    ["Double-Opt-in", "Die Datenbank ist auf eine doppelte Einwilligung vorbereitet. Schaltet der Betreiber das ein und ist der E-Mail-Versand konfiguriert, bleibt die Adresse unbestätigt, bis Sie den Link öffnen. Bis dahin kann eine Anmeldung als bestätigt gespeichert werden, damit die Liste nutzbar ist. Löschung können Sie über die Kontaktadresse im Impressum verlangen, sobald sie eingetragen ist."],
    ["Kontaktformular und Validator-Bewerbungen", "Name, E-Mail, Nachricht und die angegebenen Validator-Felder werden in derselben Datenbank gespeichert, damit der Betreiber antworten kann. Rechtsgrundlage sind vorvertragliche Schritte oder das berechtigte Interesse, die Anfrage zu lesen (Art. 6 Abs. 1 lit. b oder f DSGVO), je nach Anfrage."],
    ["Zweck", "Wartelistendaten dienen nur dazu, Sie zu informieren, falls ein Verkauf oder ein Netzupdate angekündigt wird. Sie werden nicht verkauft und nicht für Werbenetzwerke profiliert."],
    ["Speicherdauer", "[PLACEHOLDER: wie lange Warteliste, Kontakt und Bewerbungen gespeichert bleiben und wann sie gelöscht werden]."],
    ["Auftragsverarbeiter", "[PLACEHOLDER: Name und Anschrift von Host, Datenbank und E-Mail-Dienst]. Die Website kann bei Vercel liegen und Vercel Web Analytics nutzen. Ist Analytics aktiv, kann Vercel technische Anfragedaten verarbeiten. Prüfen Sie die aktuellen Verarbeiter, bevor Sie diese Seite veröffentlichen."],
    ["Cookies", "Die Seiten selbst setzen kein Marketing-Cookie. Host oder Analytics können ein technisches Cookie setzen. [PLACEHOLDER: Liste der Cookies, Zweck und Dauer]."],
    ["Ihre Rechte", "Sie können Auskunft, Berichtigung, Löschung, Einschränkung und eine Kopie verlangen und die Einwilligung widerrufen. Der Widerruf berührt die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung nicht. Sie können sich bei einer Aufsichtsbehörde beschweren. [PLACEHOLDER: zuständige Aufsichtsbehörde, zum Beispiel am Sitz des Verantwortlichen]."],
    ["Pflichtfelder", "Die Warteliste kann ohne E-Mail und ohne die Einwilligungs-Checkbox nicht gespeichert werden. Die anderen Formulare können ohne die als erforderlich markierten Felder nicht gespeichert werden."],
  ],
} as const

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const copy = pageCopy[locale].privacy
  return pageMetadata({ locale, path: "/datenschutz", title: copy.metaTitle, description: copy.metaDescription })
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const copy = pageCopy[locale].privacy

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-36">
      <h1 className="text-4xl text-white md:text-5xl">{copy.title}</h1>
      <p className="mt-3 text-sm text-white/50">{copy.updated}</p>
      <div className="mt-10 space-y-8">
        {sections[locale].map(([title, body]) => (
          <section key={title}>
            <h2 className="text-2xl text-white">{title}</h2>
            <p className="mt-3 leading-relaxed text-white/75">{body}</p>
          </section>
        ))}
      </div>
    </article>
  )
}
