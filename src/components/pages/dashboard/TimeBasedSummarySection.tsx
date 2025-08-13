"use client"

// REACT
import { useState, useEffect } from "react"

// RECHARTS
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

// SHADCN
import {
    ToggleGroup,
    ToggleGroupItem,
} from "@/components/ui/toggle-group"

import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartLegendContent
} from "@/components/ui/chart"

const chartConfig = {
    income: {
        label: "Income",
        color: "#2563eb",
    },
    expense: {
        label: "Expense",
        color: "#60a5fa",
    },
} satisfies ChartConfig

export function TimeBasedSummarySection() {

    const chartFields = {
        yearly: [
            { month: "Jan", income: 186, expense: 80 },
            { month: "Feb", income: 305, expense: 200 },
            { month: "Mar", income: 237, expense: 120 },
            { month: "Apr", income: 73, expense: 190 },
            { month: "May", income: 209, expense: 130 },
            { month: "Jun", income: 214, expense: 140 },
            { month: "Jul", income: 186, expense: 80 },
            { month: "Aug", income: 305, expense: 200 },
            { month: "Sep", income: 237, expense: 120 },
            { month: "Oct", income: 73, expense: 190 },
            { month: "Nov", income: 209, expense: 130 },
            { month: "Dec", income: 214, expense: 140 }
        ],
        monthly: [
            { month: "8/01", income: 186, expense: 80 },
            { month: "8/02", income: 305, expense: 200 },
            { month: "8/03", income: 237, expense: 120 },
            { month: "8/04", income: 73, expense: 190 },
            { month: "8/05", income: 209, expense: 130 },
            { month: "8/06", income: 214, expense: 140 },
            { month: "8/07", income: 186, expense: 80 },
            { month: "8/08", income: 305, expense: 200 },
            { month: "8/09", income: 237, expense: 120 },
            { month: "8/10", income: 73, expense: 190 },
            { month: "8/11", income: 209, expense: 130 },
            { month: "8/12", income: 214, expense: 140 },
            { month: "8/13", income: 186, expense: 80 },
            { month: "8/14", income: 305, expense: 200 },
            { month: "8/15", income: 237, expense: 120 },
            { month: "8/16", income: 73, expense: 190 },
            { month: "8/17", income: 209, expense: 130 },
            { month: "8/18", income: 214, expense: 140 },
            { month: "8/19", income: 186, expense: 80 },
            { month: "8/20", income: 305, expense: 200 },
            { month: "8/21", income: 237, expense: 120 },
            { month: "8/22", income: 73, expense: 190 },
            { month: "8/23", income: 209, expense: 130 },
            { month: "8/24", income: 214, expense: 140 },
            { month: "8/25", income: 186, expense: 80 },
            { month: "8/26", income: 305, expense: 200 },
            { month: "8/27", income: 237, expense: 120 },
            { month: "8/28", income: 73, expense: 190 },
            { month: "8/29", income: 209, expense: 130 },
            { month: "8/30", income: 214, expense: 140 },
            { month: "8/31", income: 214, expense: 140 }
        ],
        weekly: [
            { month: "8/1", income: 186, expense: 80 },
            { month: "8/2", income: 305, expense: 200 },
            { month: "8/3", income: 237, expense: 120 },
            { month: "8/4", income: 73, expense: 190 },
            { month: "8/5", income: 209, expense: 130 },
            { month: "8/6", income: 214, expense: 140 },
            { month: "8/7", income: 186, expense: 80 }
        ]
    }

    const [chartData, setChartData] = useState(chartFields['monthly'])
    const [selectedRange, setSelectedRange] = useState('monthly')

    const handleRangeChange = (value:string) => {
        setSelectedRange(value)
    }

    useEffect(() => {
        setChartData(chartFields[selectedRange])
    }, [selectedRange])

    return <section className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
            <p className="text-muted-foreground text-md">Time Based Summary</p>
            <ToggleGroup variant="outline" type="single" value={selectedRange} onValueChange={handleRangeChange}>
                <ToggleGroupItem value="weekly">
                    <span>Weekly</span>
                </ToggleGroupItem>
                <ToggleGroupItem value="monthly">
                    <span>Monthly</span>
                </ToggleGroupItem>
                <ToggleGroupItem value="yearly">
                    <span>Yearly</span>
                </ToggleGroupItem>
            </ToggleGroup>
        </div>
        <ChartContainer config={chartConfig} className="h-[20rem] w-full">
            <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="month"
                    tickLine={true}
                    tickMargin={10}
                    axisLine={false}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="income" fill="var(--color-destructive)" radius={4} />
                <Bar dataKey="expense" fill="var(--color-chart-2)" radius={4} />
            </BarChart>
        </ChartContainer>
    </section>
}
