"use client"

import { TrendingUp} from "lucide-react"
import { Bar, BarChart, CartesianGrid, LabelList, XAxis} from "recharts"

import {
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

import { formatNumber } from "@/lib/utils"

interface SelectedPeriodProps {
    selectedPeriod : {
        id: string,
        title: string,
        value: string,
        duration: string
    }
}

// Chart data for ageGroup

const chartData = [
  { ageGroup: "18-24", users: 850, percentage: 17, fill: 'var(--chart-1)'},
  { ageGroup: "25-34", users: 1500, percentage: 30, fill: 'var(--chart-2)'},
  { ageGroup: "35-44", users: 750, percentage: 15, fill: 'var(--chart-3)'},
  { ageGroup: "45-54", users: 1000, percentage: 20, fill: 'var(--chart-4)'},
  { ageGroup: "55-64", users: 500, percentage: 10, fill: 'var(--chart-5)'},
  { ageGroup: "65+", users: 400, percentage: 8, fill: 'var(--chart-6)'},
]

var trendingAgeGroup = '25-34'
const trendingMarginAgeGroup = '30'

const chartConfig = {
  users: {
    label: "Users",
  },
} satisfies ChartConfig

export function AudienceAgeGroupChart({selectedPeriod}: SelectedPeriodProps) {
    return (
        <>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <BarChart
                        accessibilityLayer
                        data={chartData}
                        margin={{
                        top: 20,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                        dataKey="ageGroup"
                        tick={{fill: 'var(--color-foreground)'}}
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(0, 5)}
                        />
                        <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent 
                            indicator="line"
                            formatter={(value, name, item) => (
                                    <div className="flex w-full flex-wrap items-stretch gap-2">
                                        <div
                                            className="w-1 shrink-0 rounded-xs"
                                            style={{ backgroundColor: item.payload.fill}}
                                        />
                                        <div className="flex flex-1 flex-col justify-between leading-none gap-1.5">
                                            <span className="font-medium text-foreground capitalize">Visitors</span>
                                            <span className="flex w-full justify-between">  
                                                <span className="text-muted-foreground font-medium">
                                                    {item.payload.ageGroup}
                                                </span>
                                                    <span className="text-foreground font-mono font-medium tabular-nums">
                                                    {formatNumber(Number(item.payload.users))}
                                                </span>
                                            </span>
                                        </div>
                                    </div>
                                )}
                            />}
                        />
                        <Bar dataKey="percentage" fill="fill" radius={8}>
                            <LabelList
                                position="top"
                                offset={12}
                                className="fill-foreground"
                                fontSize={12}
                                formatter={(value) => `${value}%`}
                            />
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2 text-sm">
                <div className="flex items-center gap-2 font-medium">
                    {trendingAgeGroup} age group trending highest by {trendingMarginAgeGroup}% for last {selectedPeriod.duration} <TrendingUp className="h-4 w-4 text-green-700" />
                </div>
                <div className="font-medium text-muted-foreground capitalize">
                    Audience breakdown by age group for <span className="font-bold"> (last {selectedPeriod.duration})</span>
                </div>
            </CardFooter>
        </>
    )
}