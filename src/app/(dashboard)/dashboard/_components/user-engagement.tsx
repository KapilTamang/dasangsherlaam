"use client"

import { TrendingUp } from "lucide-react"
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
import {formatAnalyticsTime } from "@/lib/utils"

interface SelectedPeriodProps {
  selectedPeriod: {
    id: string,
    title: string,
    value: string,
    duration: string
  }
}

const chartData = [
  { source: "organic", session: 186000},
  { source: "direct", session: 305000},
  { source: "social", session: 237000},
  { source: "ads", session: 734000},
  { source: "referral", session: 209000},
  { source: "email", session: 214000},
]

const trendingMargin = '4.5'
const trendingSource = "Ads"

const chartConfig = {
  session: {
    label: "Average Session",
    color: "var(--chart-1)"
  }
 
} satisfies ChartConfig

export function UserEngagement({selectedPeriod}: SelectedPeriodProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>User Enagement vs Different Traffic Sources</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="aspect-square w-full max-h-50">
                <LineChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                    top: 20,
                    left: 16,
                    right: 16,
                    }}
                >
                    <CartesianGrid vertical={false} />
                    <XAxis
                    dataKey="source"
                    tickLine={false}
                    tick={{fill: 'var(--color-foreground)'}}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value.slice(0, 3)}
                    />
                    <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent 
                        indicator="line" 
                        valueFormatter={(value) => formatAnalyticsTime(Number(value))}
                    />}
                    />
                    <Line
                    dataKey="session"
                    type="linear"
                    stroke="var(--color-session)"
                    strokeWidth={2}
                    dot={{
                        fill: "var(--color-session)",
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
                            formatter={(value) => {
                                return formatAnalyticsTime(Number(value))
                            }}
                        />
                    </Line> 
                </LineChart>
            </ChartContainer>
        </CardContent>
        <CardFooter className="flex-col items-start gap-2 text-sm">
            <div className="flex items-center gap-2 font-medium">
                {trendingSource} traffic trending highest by {trendingMargin}% for last {selectedPeriod.duration} <TrendingUp className="h-4 w-4 text-green-700" />
            </div>
            <div className="capitalize text-muted-foreground">
                User engagement breakdown by traffic for the <span className="font-bold">(last {selectedPeriod.duration})</span>
            </div>
        </CardFooter>
    </Card>
  )
}
