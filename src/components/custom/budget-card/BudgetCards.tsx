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

// LUCIDE
import { Circle, CirclePlus } from "lucide-react"

// COMPONENTS
import { BudgetCard } from "./BudgetCard"
import { CURRENCY_CONSTANTS } from "@/utils/CurrencyConstants"

const dummyBudgets = [{
    budgetName: "Apartment Bills",
    budgetAmount: 1340,
    budgetSpent: 350.29,
    color: "#f69726"
},{
    budgetName: "Family Support",
    budgetAmount: 15000,
    budgetSpent: 14000,
    color: "red"
},{
    budgetName: "Work Commute",
    budgetAmount: 1040,
    budgetSpent: 500,
    color: "red"
},{
    budgetName: "Office Food",
    budgetAmount: 500,
    budgetSpent: 0,
    color: "#f69726"
},{
    budgetName: "Girlfriend Dates",
    budgetAmount: 3000,
    budgetSpent: 0,
    color: "#f69726"
},{
    budgetName: "Unexpected",
    budgetAmount: 4000,
    budgetSpent: 0,
    color: "#f69726"
},{
    budgetName: "Needs and Wants",
    budgetAmount: 3000,
    budgetSpent: 0,
    color: "#f69726"
}]

export function BudgetCards(){

    return <ScrollArea className="w-full rounded-md border whitespace-nowrap">
        <div className="flex w-max space-x-4 p-4">
            {dummyBudgets.map(({budgetName, budgetAmount, budgetSpent, color}) => <BudgetCard key={budgetName} budgetName={budgetName} budgetAmount={budgetAmount} budgetSpent={budgetSpent} color={color} currency={CURRENCY_CONSTANTS['PHP']}/>)}
            <Card className="w-[250px] px-5 py-3 gap-1 flex justify-center items-center cursor-pointer bg-accent">
                <CirclePlus className="text-muted-foreground"/>
                <CardDescription className="text-muted-foreground">Add a Budget</CardDescription>
            </Card>
        </div>
        <ScrollBar orientation="horizontal" />
    </ScrollArea>
}