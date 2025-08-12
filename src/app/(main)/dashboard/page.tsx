

// COMPONENTS
import { PageWrapper } from "@/components/custom/PageWrapper"
import { WalletsSection } from "@/components/pages/dashboard/WalletsSection"
import { SummarySection } from "@/components/pages/dashboard/SummarySection"

export default function Dashboard() {
    return <PageWrapper>
        <h3 className="scroll-m-20 text-4xl font-semibold tracking-tight">
            Hey There, Dwain!
        </h3>
        <WalletsSection />
        <SummarySection />
    </PageWrapper>
}
