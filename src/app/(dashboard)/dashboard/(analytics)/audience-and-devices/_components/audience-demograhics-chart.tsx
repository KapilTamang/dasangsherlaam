"use client"

import { TrendingUp, TrendingDown } from "lucide-react"
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts"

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

interface SelectedPeriodProps {
    selectedPeriod : {
        id: string,
        title: string,
        value: string,
        duration: string
    }
}

var trending = 'positive'

const trendingMargin = '6.5%'

const chartData = [
  { ageGroup: "18-24", users: 17, fill: 'var(--chart-1)'},
  { ageGroup: "25-34", users: 30, fill: 'var(--chart-2)'},
  { ageGroup: "35-44", users: 15, fill: 'var(--chart-3)'},
  { ageGroup: "45-54", users: 20, fill: 'var(--chart-4)'},
  { ageGroup: "55-64", users: 10, fill: 'var(--chart-5)'},
  { ageGroup: "65+", users: 8, fill: 'var(--chart-6)'},
]

const chartConfig = {
  users: {
    label: "Users",
  },
} satisfies ChartConfig

export function AudienceDemographicsChart({selectedPeriod} : SelectedPeriodProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Audience Demographics</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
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
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value.slice(0, 5)}
                    />
                    <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="line"
                        valueFormatter={(value) => `${value}%`}
                    />}
                    />
                    <Bar dataKey="users" fill="fill" radius={8}>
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
            <div className="flex gap-2 font-medium">
                {
                    trending === 'positive' ? `Trending up by ${trendingMargin} this ${selectedPeriod.duration}`
                        :
                    `Trending down by ${trendingMargin} this ${selectedPeriod.duration}`
                }
                {
                    trending === 'positive' ?
                    <TrendingUp className="w-4 h-4 text-green-700"/>
                    :
                    <TrendingDown className="w-4 h-4 text-red-700"/>
                }
            </div>
            <div className="font-medium text-muted-foreground capitalize">
                Audience breakdown by age group for <span className="font-bold"> (last {selectedPeriod.duration})</span>
            </div>
        </CardFooter>
    </Card>
  )
}
