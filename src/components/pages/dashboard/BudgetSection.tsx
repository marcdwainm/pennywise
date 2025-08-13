// COMPONENTS
import { BudgetCards } from "@/components/custom/budget-card/BudgetCards"

export function BudgetSection(){
    return <section className="flex flex-col gap-3">
        <p className="text-muted-foreground text-md">Budgets</p>
        <BudgetCards />
    </section>
}