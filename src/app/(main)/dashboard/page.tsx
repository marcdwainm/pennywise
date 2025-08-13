// COMPONENTS
import { PageWrapper } from "@/components/custom/PageWrapper"
import { WalletsSection } from "@/components/pages/dashboard/WalletsSection"
import { SummarySection } from "@/components/pages/dashboard/SummarySection"
import { TimeBasedSummarySection } from "@/components/pages/dashboard/TimeBasedSummarySection"

export default function Dashboard() {
    return <PageWrapper>
        <h3 className="scroll-m-20 text-4xl font-semibold tracking-tight">
            Hey There, Dwain!
        </h3>
        <div className="flex flex-col gap-15">
            <WalletsSection />
            <div className="grid xl:grid-cols-2 grid-cols-1 gap-10">
                <SummarySection />
                <TimeBasedSummarySection />
            </div>
        </div>
    </PageWrapper>
}
