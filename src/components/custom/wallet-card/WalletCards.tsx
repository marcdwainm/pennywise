// SHADCN
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

import { Circle, CirclePlus } from "lucide-react"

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
    return view === 'grid' ? <ScrollArea className="w-full rounded-md border whitespace-nowrap">
            <div className="flex w-max space-x-4 p-4">
                {dummyWallets.map(({walletName, amount, currency, transactionNumber, color, selected}) => <WalletCard key={walletName} walletName={walletName} amount={amount} currency={currency} transactionNumber={transactionNumber} selected={selected} />)}
                <Card className="w-[250px] px-5 py-3 gap-1 flex justify-center items-center cursor-pointer bg-accent">
                    <CirclePlus className="text-muted-foreground"/>
                    <CardDescription className="text-muted-foreground">Add a Wallet</CardDescription>
                </Card>
            </div>
            <ScrollBar orientation="horizontal" />
        </ScrollArea> : <Card className="flex flex-col p-5 gap-5">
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
