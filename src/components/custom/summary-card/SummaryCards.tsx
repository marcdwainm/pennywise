// COMPONENTS
import { SummaryCard } from "./SummaryCard"

// CONSTANTS
import { CURRENCY_CONSTANTS } from "@/utils/CurrencyConstants"

export function SummaryCards() {
  return (
    <div className="grid xl:grid-cols-4 grid-cols-2 gap-4">
      <SummaryCard title="Expense" amount={2213558.02} currency={CURRENCY_CONSTANTS['EUR']} transactionNumber={0}/>
      <SummaryCard title="Income" amount={2213558.02} currency={CURRENCY_CONSTANTS['EUR']} transactionNumber={0}/>
      <SummaryCard title="Lent" amount={2213558.02} currency={CURRENCY_CONSTANTS['EUR']} transactionNumber={0}/>
      <SummaryCard title="Borrowed" amount={2213558.02} currency={CURRENCY_CONSTANTS['EUR']} transactionNumber={0}/>
    </div>
  )
}
