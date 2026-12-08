import { socialLinks } from "@/lib/site"

/** Neutral community links. This used to render named quotes that were not verifiable. */
export default function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="text-3xl text-white">Community</h2>
      <p className="mt-4 max-w-2xl text-white/70">
        The project has not published verified user stories. Follow the channels once the official profiles exist. These links are placeholders.
      </p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {socialLinks.map((link) => (
          <li key={link.id}>
            <a href={link.href} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
