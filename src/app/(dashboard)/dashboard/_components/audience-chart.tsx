"use client"

import { TrendingUp, TrendingDown } from "lucide-react"
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

import { formatNumber } from "@/lib/utils"

var trending = 'negative'
const trendingMargin = '1.2%'

interface SelectedPeriodProps {
    selectedPeriod: {
        id: string,
        title: string,
        value: string,
        duration: string
    }
}

const chartData = [
  { visitor: "overall", total: 1000, percentage: 100, fill: "var(--color-overall)" },
  { visitor: "new", total: 750, percentage: 75, fill: "var(--color-new)" },
  { visitor: "returning", total: 250, percentage: 25, fill: "var(--color-returning)"}
]

const chartConfig = {
  overall: {
    label: "Total Visitors",
    color: "var(--chart-1)",
  },
  new: {
    label: "New Visitors",
    color: "var(--chart-2)",
  },
 returning: {
    label: "Returning Visitors",
    color: "var(--chart-3)"
 },
} satisfies ChartConfig

export function AudienceChart({selectedPeriod} : SelectedPeriodProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Audience</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="aspect-square max-h-50 w-full">
                <BarChart
                    accessibilityLayer
                    data={chartData}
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
                        chartConfig[value as keyof typeof chartConfig]?.label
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
                                        <span className="font-medium text-foreground capitalize">{item.payload.visitor} Visitors</span>
                                        <span className="flex w-full justify-between">  
                                            <span className="text-muted-foreground font-medium">
                                                total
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
            <div className="flex gap-2 font-medium">
                {
                        trending === 'positive' ? `Visitors trending up by ${trendingMargin} for last ${selectedPeriod.duration}`
                        :
                        `Visitors trending down by ${trendingMargin} for last ${selectedPeriod.duration}`
                    }
                    {
                        trending === 'positive' ?
                        <TrendingUp className="w-4 h-4 text-green-700"/>
                        :
                        <TrendingDown className="w-4 h-4 text-red-700"/>
                    }
            </div>
            <div className="capitalize text-muted-foreground">
                Visitor breakdown for the <span className="font-bold">(last {selectedPeriod.duration})</span>
            </div>
        </CardFooter>
    </Card>
  )
}
