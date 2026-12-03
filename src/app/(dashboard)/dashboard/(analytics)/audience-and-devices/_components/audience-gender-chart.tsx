"use client"

import { TrendingUp} from "lucide-react"
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts"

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

const chartDataGender = [
  { visitor: "total", total: 1500, percentage: 100, fill: "var(--color-total)" },
  { visitor: "male", total: 1200, percentage: 80, fill: "var(--color-male)" },
  { visitor: "female", total: 300, percentage: 20, fill: "var(--color-female)"}
]

var trendingGender = 'Male'
const trendingMarginGender = '80'

const chartConfigGender = {
  total: {
    label: "Total Visitors",
    color: "var(--chart-1)",
  },
  male: {
    label: "Male",
    color: "var(--chart-2)",
  },
 female: {
    label: "Female",
    color: "var(--chart-3)"
 },
} satisfies ChartConfig

export function AudienceGenderChart({selectedPeriod}: SelectedPeriodProps) {
    return(
        <>
            <CardContent>
                <ChartContainer config={chartConfigGender} className="aspect-square max-h-50 w-full">
                    <BarChart
                        accessibilityLayer
                        data={chartDataGender}
                        layout="vertical"
                        margin={{
                            left: 10,
                            right: 40
                        }}
                    >
                        <CartesianGrid horizontal={false} />
                        <YAxis
                        dataKey="visitor"
                        type="category"
                        tick={{fill: 'var(--color-foreground)'}}
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) =>
                            chartConfigGender[value as keyof typeof chartConfigGender]?.label
                        }
                        />
                        <XAxis dataKey="percentage" type="number" hide/>
                        <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent 
                                indicator="line"
                                labelKey="visitor"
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
                                                    {item.payload.visitor}
                                                </span>
                                                    <span className="text-foreground font-mono font-medium tabular-nums">
                                                    {formatNumber(Number(item.payload.total))}
                                                </span>
                                            </span>
                                        </div>
                                    </div>
                                )}
                            />}
                        />
                        <Bar dataKey="percentage" fill="var(--color-fill)" radius={4}>
                            <LabelList
                                dataKey="percentage"
                                position="right"
                                offset={8}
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
                    {trendingGender} audience trending highest by {trendingMarginGender}% for last {selectedPeriod.duration} <TrendingUp className="h-4 w-4 text-green-700" />
                </div>
                <div className="font-medium text-muted-foreground capitalize">
                    Audience breakdown by gender for <span className="font-bold"> (last {selectedPeriod.duration})</span>
                </div>
            </CardFooter>
        </>
    )
}