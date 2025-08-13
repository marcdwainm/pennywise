// SHADCN
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type CardProps = {
    walletName: string;
    amount: number;
    currency: Record<string, string | number>;
    transactionNumber: number;
    selected?: boolean
}

export function WalletCard({ walletName, amount, currency, transactionNumber, selected } : CardProps) {
    return <Card>
        <CardHeader>
            <CardDescription className="font-bold">{walletName}</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums">
                <span>{currency.code} {amount}</span>
            </CardTitle>
            <CardDescription>{transactionNumber} transactions</CardDescription>
        </CardHeader>
    </Card>
}