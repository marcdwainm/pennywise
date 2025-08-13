// SHADCN
import {
    Card,
    CardDescription,
    CardFooter,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

type CardProps = {
    budgetName: string
    budgetAmount: number
    budgetSpent: number
    color: string
    currency: Record<string, string | number>
}

export function BudgetCard({ budgetName, budgetAmount, budgetSpent, color, currency }: CardProps) {

    const today = new Date()

    // First day of current month
    const startDate = new Date(today.getFullYear(), today.getMonth(), 1)

    // Last day of current month
    const endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0)

    // Remaining budget
    const remaining = budgetAmount - budgetSpent

    // Progress percentage
    const percentSpent = (budgetSpent / budgetAmount) * 100

    // Days left (including today)
    const msInDay = 1000 * 60 * 60 * 24
    const daysLeft = Math.max(0, Math.ceil((endDate.getTime() - today.getTime()) / msInDay))

    // Daily allowance
    const dailyAllowance = daysLeft > 0 ? remaining / daysLeft : 0

    return (
        <Card className={`gap-3 w-[400px] py-4`}>
            <CardHeader>
                <CardTitle className="text-2xl">{budgetName}</CardTitle>
                <CardDescription className="text-xs">
                    {currency.code}
                    {remaining.toFixed(2)} left of {currency.code}
                    {budgetAmount.toFixed(2)}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex gap-3 justify-center items-center">
                    <span>
                        {startDate.toLocaleString("default", { month: "short" })}{" "}
                        {startDate.getDate()}
                    </span>
                    <Progress value={percentSpent} />
                    <span>
                        {endDate.toLocaleString("default", { month: "short" })}{" "}
                        {endDate.getDate()}
                    </span>
                </div>
            </CardContent>
            <CardFooter>
                <p className="text-muted-foreground text-xs">
                    You can spend {currency.code}
                    {dailyAllowance.toFixed(2)}/day for {daysLeft} more days
                </p>
            </CardFooter>
        </Card>
    )
}
