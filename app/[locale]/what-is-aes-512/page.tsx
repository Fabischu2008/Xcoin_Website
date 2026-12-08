import type { Metadata } from "next"
import Link from "next/link"
import BackButton from "@/components/back-button"

export const metadata: Metadata = {
  title: "AES-256-GCM, not AES-512",
  description:
    "There is no standardized AES-512. Where Xcoin needs symmetric encryption, the accurate algorithm is AES-256-GCM, alongside post-quantum signatures and zk-STARKs.",
}

export default function AesPage() {
  return (
    <div className="relative overflow-hidden pt-32 pb-24">
      <BackButton fallbackHref="/learning" position="top" />
      <article className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-semibold text-white md:text-5xl">Symmetric encryption is AES-256-GCM</h1>
        <p className="mt-6 text-lg leading-relaxed text-white/75">
          NIST’s Advanced Encryption Standard has three key sizes: 128, 192, and 256 bits. There is no AES-512 in that standard.
          Older pages on this site that said “AES-512” were technically wrong. That name is not a claim this project makes.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-white/75">
          Where the design needs symmetric authenticated encryption, the accurate name is AES-256-GCM. Privacy of transactions is still described by{" "}
          <Link href="/what-is-zk-starks" className="text-[#93c5fd] underline">zk-STARKs</Link>, stealth addresses, and optional view keys.
          Signatures aimed at quantum resistance are{" "}
          <Link href="/what-is-sphincs-plus" className="text-[#93c5fd] underline">SPHINCS+</Link>, not a longer AES key.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-white/75">
          A longer key name does not by itself make a system safe, and this page is not a promise about an implementation that has not shipped.
        </p>
      </article>
    </div>
  )
}
