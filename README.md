# Xcoin website

Marketing site for the pre-launch Xcoin project. Next.js 16, React 19, Tailwind CSS 4, Prisma, and PostgreSQL.

English lives under `/en`, German under `/de`. Article pages that are not in the translated set stay in English on both locales.

## Facts used in the copy

- XXX Token price: **EUR 10** per token.
- Redemption at DAG launch: **1 XXX Token = 1 Xcoin**.
- XXX Tokens are planned on **Solana**.
- **21 million** Xcoins, created at genesis. No mining. No staking. Validators earn transaction fees only.
- DAG+ consensus, zk-STARKs, post-quantum signatures, privacy by default, optional view keys.
- Funding goal: **EUR 6 million**.
- “Xcoin” is a placeholder name until shortly before launch.
- There is no sale on this website. Every buy-style button goes to the waitlist.

## Run locally

```bash
cp .env.example .env
# Set DATABASE_URL to a real PostgreSQL database before collecting signups.
pnpm install
pnpm db:migrate
pnpm dev
```

`pnpm build` runs `prisma generate`. The variable `DATABASE_URL` must exist for Prisma. The build script falls back to a non-connecting placeholder URL so generation can finish without a live database. The waitlist API will fail until a real database has been migrated.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes, for signups | PostgreSQL connection string |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | Canonical origin, sitemap, confirmation links |
| `WAITLIST_IP_SALT` | Yes, before production | Salt for the SHA-256 hash of the requester IP. **TODO:** set a long random value and do not commit it |
| `WAITLIST_REQUIRE_DOUBLE_OPT_IN` | No | `true` keeps a signup pending until the email link is opened |
| `RESEND_API_KEY` | Only for double opt-in mail | Resend API key. **TODO:** create one before requiring confirmation |
| `EMAIL_FROM` | Only with Resend | Verified from-address, for example `Xcoin <noreply@example.com>` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `SMTP_TO` | No | Documented for a later mailer. The waitlist sender uses Resend, not these variables |

Leave `WAITLIST_REQUIRE_DOUBLE_OPT_IN` unset or `false` until `RESEND_API_KEY` and `EMAIL_FROM` work. Otherwise new rows stay pending and no email is sent (`status: pending_no_mail`).

Apply the schema:

```bash
pnpm db:migrate
```

The initial migration creates `contacts`, `validator_applications`, and `waitlist_signups`.

## Still to fill in

See the German pull-request description for the full checklist. Short version:

- Impressum and privacy policy fields marked `[PLACEHOLDER]`
- Social URLs in `lib/site.ts` (`TODO`, currently `example.com`)
- `WAITLIST_IP_SALT`, `DATABASE_URL`, and optional Resend keys
- Missing video: the previous homepage also referenced `/vid/xcoin-vid.mp4`, which is not in this repository. The new hero uses `/xcoin-vid-compressed.mp4` and `/xcoin-vid-poster.jpg`. No smaller mobile encode of that hero is in the repo, so phones show the poster until play is pressed.

## Routes worth knowing

- `/en` and `/de` — homepage with `#waitlist`
- `/en/waitlist` and `/de/waitlist`
- `/en/how-to-get-xcoin` and `/de/how-to-get-xcoin`
- `/en/impressum`, `/en/datenschutz`, `/en/legal` (and the `/de` copies)
- `POST /api/waitlist` — stores a signup
- `GET /api/waitlist/confirm?token=` — confirms a double opt-in token
