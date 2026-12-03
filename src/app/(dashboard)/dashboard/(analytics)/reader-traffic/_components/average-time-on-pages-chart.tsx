"use client"

import { TrendingUp } from "lucide-react"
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

import { formatAnalyticsTime } from "@/lib/utils"

interface SelectedPeriodProps {
    selectedPeriod : {
        id: string,
        title: string,
        value: string,
        duration: string
    }
}

const chartData = [
  {page: "home", averageTime: 156000, fill: 'var(--color-home)'},
  {page: "blog", averageTime: 105000, fill: 'var(--color-blog)'},
  {page: "category", averageTime: 237000, fill: 'var(--color-category)'},
  {page: "contact", averageTime: 73000, fill: 'var(--color-contact)'},
  {page: "search", averageTime: 209000, fill: 'var(--color-search)'},
  {page: "about", averageTime: 214000, fill: 'var(--color-about)'},
  {page: "policy", averageTime: 104000, fill: 'var(--color-policy)'},
]

const trendingPage = "Policy"
const trendingMargin = "2.2"

const chartConfig = {
  averageTime: {
      label: "Average Time"
  },
  home: {
    label: "Home",
    color: "var(--chart-1)",
  },
  blog: {
    label: "Blog",
    color: "var(--chart-2)",
  },
  category: {
    label: "Category",
    color: "var(--chart-3)",
  },
  contact: {
    label: "Contact",
    color: "var(--chart-4)",
  },
  search: {
    label: "Search",
    color: "var(--chart-5)",
  },
  about: {
    label: "About",
    color: "var(--chart-6)"
  },
  policy: {
    label: "Policy",
    color: "var(--chart-7)"
  },
} satisfies ChartConfig

export function AverageTimeOnPagesChart({selectedPeriod}: SelectedPeriodProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Average Time On Pages</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-50 w-full">
                <BarChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                    top: 20,
                    }}
                >
                    <CartesianGrid vertical={false} />
                    <XAxis
                    dataKey="page"
                    tick={{fill: 'var(--color-foreground)'}}
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value.slice(0, 3)}
                    />
                    <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent
                        valueFormatter={(value) => formatAnalyticsTime(Number(value))}
                    />}
                    />
                    <Bar dataKey="averageTime" fill="fill" radius={8}>
                        <LabelList
                            position="top"
                            offset={12}
                            className="fill-foreground"
                            fontSize={12}
                            formatter={(value) => formatAnalyticsTime(Number(value))}
                        />
                    </Bar>
                </BarChart>
            </ChartContainer>
        </CardContent>
        <CardFooter className="flex-col items-start gap-2 text-sm">
            <div className="flex items-center gap-2 font-medium">
                {trendingPage} page trending highest by {trendingMargin}% for last {selectedPeriod.duration} <TrendingUp className="h-4 w-4 text-green-700" />
            </div>
            <div className="capitalize text-muted-foreground">
                Average time on pages breakdown for the <span className="font-bold">(last {selectedPeriod.duration})</span>
            </div>
        </CardFooter>
    </Card>
  )
}
