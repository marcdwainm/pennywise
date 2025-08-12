// SHADCN
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Circle } from "lucide-react"

// COMPONENTS
import { WalletCard } from "./WalletCard"

// CONSTANTS
import { CURRENCY_CONSTANTS } from "@/utils/CurrencyConstants"

type CardsProps = {
    view: string;
}

const dummyWallets = [{
    walletName: "UnionBank",
    amount: 3,
    currency: CURRENCY_CONSTANTS['PHP'],
    transactionNumber: 0,
    color: "#f69726",
    selected: true
},{
    walletName: "SeaBank",
    amount: 21047.81,
    currency: CURRENCY_CONSTANTS['PHP'],
    transactionNumber: 0,
    color: "#ea5e00",
    selected: true
},{
    walletName: "Wallet",
    amount: 1529.25,
    currency: CURRENCY_CONSTANTS['PHP'],
    transactionNumber: 0,
    color: "#733318",
    selected: true
},{
    walletName: "GCash",
    amount: 359,
    currency: CURRENCY_CONSTANTS['PHP'],
    transactionNumber: 0,
    color: "#007dfe",
    selected: true
},{
    walletName: "PiggyBank",
    amount: 70050,
    currency: CURRENCY_CONSTANTS['PHP'],
    transactionNumber: 0,
    color: "#bf39bb",
    selected: true
},{
    walletName: "Maya",
    amount: 21.02,
    currency: CURRENCY_CONSTANTS['PHP'],
    transactionNumber: 0,
    color: "#00b362",
    selected: true
}]

export function WalletCards({ view }: CardsProps) {
    return view === 'grid' ? <div className="grid xl:grid-cols-5 grid-cols-2 gap-4">
        {dummyWallets.map(({walletName, amount, currency, transactionNumber, color, selected}) => <WalletCard walletName={walletName} amount={amount} currency={currency} transactionNumber={transactionNumber} selected={selected} />)}
    </div> : <Card className="flex flex-col p-5 gap-5">
        {dummyWallets.map(({walletName, amount, currency, transactionNumber, color, selected}) => {
            return <div className="flex justify-between items-center">
                <div className="flex gap-5 items-center">
                    <Circle className="w-5 h-5" color={color} />
                    <div>
                        <h4 className="text-md leading-none font-medium">{walletName}</h4>
                        <span className="text-muted-foreground">{transactionNumber} transactions</span>
                    </div>
                </div>
                <span className="font-bold">{currency.code} {amount}</span>
            </div>
        })}
    </Card>
    
}
