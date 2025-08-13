// SHADCN
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type CardProps = {
    title: "Expense" | "Income" | "Lent" | "Borrowed";
    amount: number;
    currency: Record<string, string | number>;
    transactionNumber: number
}

const textColorMapping = {
    "Expense": "text-destructive",
    "Income": "text-chart-2",
    "Lent": "",
    "Borrowed": ""
}

export function SummaryCard({ title, amount, currency, transactionNumber } : CardProps) {
    return <Card className="text-center">
        <CardHeader>
            <CardTitle className="">{title}</CardTitle>
            <CardTitle className="text-2xl font-semibold tabular-nums">
                <span className={textColorMapping[title]}>{currency.code} {amount}</span>
            </CardTitle>
            <CardDescription>{transactionNumber} transactions</CardDescription>
        </CardHeader>
    </Card>
}