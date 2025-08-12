// COMPONENTS
import { SummaryCards } from "@/components/custom/summary-card/SummaryCards"

export function SummarySection(){
    return <section className="flex flex-col gap-3">
        <p className="text-muted-foreground text-md">Summary</p>
        <SummaryCards />
    </section>
}