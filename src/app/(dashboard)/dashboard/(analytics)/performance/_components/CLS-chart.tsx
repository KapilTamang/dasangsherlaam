"use client"

import { TrendingUp, TrendingDown } from "lucide-react"
import { CartesianGrid, LabelList, Line, LineChart, XAxis } from "recharts"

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

import { formatAnalyticsTime } from "@/lib/utils"

const chartData = [
  { date: "2026-09-01", performance: 0.5},
  { date: "2026-09-02", performance: 0.7},
  { date: "2026-09-03", performance: 0.1},
  { date: "2026-09-04", performance: 0.4},
  { date: "2026-09-05", performance: 1.9},
  { date: "2026-09-06", performance: 0.4},
  { date: "2026-09-07", performance: 0.2}
]

var trending = "negative"
const trendingMargin = "5.5"

const chartConfig = {
  performance: {
    color: "var(--chart-3)"
  }
 
} satisfies ChartConfig

export function CLSChart() {
  return (
    <Card>
        <CardHeader>
            <CardTitle>CLS Performance Trend</CardTitle>
            <CardDescription>Visual stability</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="aspect-square w-full max-h-50">
                <LineChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                    top: 24,
                    left: 20,
                    right: 12,
                    }}
                >
                    <CartesianGrid vertical={false} />
                    <XAxis
                    dataKey="date"
                    tickLine={false}
                    tick={{fill: 'var(--color-foreground)'}}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => {
                        const date = new Date(value)
                        return date.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        })
                    }}
                    />
                    <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent
                    labelFormatter={(value) => {
                            return new Date(String(value)).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            })
                        }}
                        valueFormatter={(value) => formatAnalyticsTime(Number(value))}
                        indicator="line" />}
                    />
                    <Line
                    dataKey="performance"
                    type="linear"
                    stroke="var(--color-performance)"
                    strokeWidth={2}
                    dot={{
                        fill: "var(--color-performance)",
                    }}
                    activeDot={{
                        r: 6,
                    }}
                    >
                        <LabelList
                            position="top"
                            offset={12}
                            className="fill-foreground capitalize"
                            fontSize={12}
                            formatter={(value) => formatAnalyticsTime(Number(value))}
                        />
                    </Line> 
                </LineChart>
            </ChartContainer>
        </CardContent>
        <CardFooter className="flex-col items-start gap-2 text-sm">
            <div className="flex gap-2 font-medium">
                {
                    trending === 'positive' ? `CLS performance trending up by ${trendingMargin} this week`
                        :
                    `CLS performance trending down by ${trendingMargin} this week`
                }
                {
                    trending === 'positive' ?
                    <TrendingUp className="w-4 h-4 text-green-700"/>
                    :
                    <TrendingDown className="w-4 h-4 text-red-700"/>
                }
            </div>
            <div className="font-medium text-muted-foreground capitalize">
                CLS performance breakdown for the <span className="font-bold"> (last week)</span>
            </div>
        </CardFooter>
    </Card>
  )
}
