"use client"

const rows = [
  { label: "Xcoin supply", value: "21 million, created at genesis" },
  { label: "Mining", value: "None" },
  { label: "Staking rewards", value: "None. Validators earn transaction fees only." },
  { label: "XXX Token price", value: "EUR 10 (planned, sale not open)" },
  { label: "Redemption", value: "1 XXX Token = 1 Xcoin at DAG launch" },
  { label: "Funding goal", value: "EUR 6 million" },
]

export default function TokenomicsChart() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold sm:text-3xl">Supply, not a sale chart</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
          The 21 million figure is the Xcoin supply. It is not a count of tokens for sale, and this page does not publish a percentage allocation.
        </p>
      </div>
      <dl className="grid gap-3 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label} className="rounded-xl border border-white/10 p-4">
            <dt className="text-sm text-white/60">{row.label}</dt>
            <dd className="mt-1 text-white">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
