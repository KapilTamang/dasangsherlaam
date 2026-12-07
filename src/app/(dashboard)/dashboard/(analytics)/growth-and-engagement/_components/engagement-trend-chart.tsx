"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { useIsMobile } from "@/hooks/use-mobile"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart"

import { formatAnalyticsTime } from "@/lib/utils"

const chartData = [
  { date: "2024-04-01", avgEngagement: 200000,},
  { date: "2024-04-02", avgEngagement: 450000,},
  { date: "2024-04-03", avgEngagement: 500000,},
  { date: "2024-04-04", avgEngagement: 680000,},
  { date: "2024-04-05", avgEngagement: 300000,},
  { date: "2024-04-06", avgEngagement: 250000,},
  { date: "2024-04-07", avgEngagement: 120000,},
  { date: "2024-04-08", avgEngagement: 700000,},
  { date: "2024-04-09", avgEngagement: 850000,},
  { date: "2024-04-10", avgEngagement: 400000,},
  { date: "2024-04-11", avgEngagement: 450000,},
  { date: "2024-04-12", avgEngagement: 750000,},
  { date: "2024-04-13", avgEngagement: 340000,},
  { date: "2024-04-14", avgEngagement: 550000,},
  { date: "2024-04-15", avgEngagement: 200000,},
  { date: "2024-04-16", avgEngagement: 390000,},
  { date: "2024-04-17", avgEngagement: 450000,},
  { date: "2024-04-18", avgEngagement: 980000,},
  { date: "2024-04-19", avgEngagement: 650000,},
  { date: "2024-04-20", avgEngagement: 500000,},
  { date: "2024-04-21", avgEngagement: 550000,},
  { date: "2024-04-22", avgEngagement: 650000,},
  { date: "2024-04-23", avgEngagement: 750000,},
  { date: "2024-04-24", avgEngagement: 330000,},
  { date: "2024-04-25", avgEngagement: 240000,},
  { date: "2024-04-26", avgEngagement: 750000,},
  { date: "2024-04-27", avgEngagement: 380000,},
  { date: "2024-04-28", avgEngagement: 120000,},
  { date: "2024-04-29", avgEngagement: 350000,},
  { date: "2024-04-30", avgEngagement: 440000,},
  { date: "2024-05-01", avgEngagement: 150000,},
  { date: "2024-05-02", avgEngagement: 230000,},
  { date: "2024-05-03", avgEngagement: 270000,},
  { date: "2024-05-04", avgEngagement: 350000,},
  { date: "2024-05-05", avgEngagement: 410000,},
  { date: "2024-05-06", avgEngagement: 480000,},
  { date: "2024-05-07", avgEngagement: 380000,},
  { date: "2024-05-08", avgEngagement: 150000,},
  { date: "2024-05-09", avgEngagement: 270000,},
  { date: "2024-05-10", avgEngagement: 230000,},
  { date: "2024-05-11", avgEngagement: 350000,},
  { date: "2024-05-12", avgEngagement: 170000,},
  { date: "2024-05-13", avgEngagement: 170000,},
  { date: "2024-05-14", avgEngagement: 480000,},
  { date: "2024-05-15", avgEngagement: 430000,},
  { date: "2024-05-16", avgEngagement: 380000,},
  { date: "2024-05-17", avgEngagement: 490000,},
  { date: "2024-05-18", avgEngagement: 350000,},
  { date: "2024-05-19", avgEngagement: 250000,},
  { date: "2024-05-20", avgEngagement: 170000,},
  { date: "2024-05-21", avgEngagement: 820000,},
  { date: "2024-05-22", avgEngagement: 810000,},
  { date: "2024-05-23", avgEngagement: 220000,},
  { date: "2024-05-24", avgEngagement: 240000,},
  { date: "2024-05-25", avgEngagement: 210000,},
  { date: "2024-05-26", avgEngagement: 230000,},
  { date: "2024-05-27", avgEngagement: 400000,},
  { date: "2024-05-28", avgEngagement: 203000,},
  { date: "2024-05-29", avgEngagement: 780000,},
  { date: "2024-05-30", avgEngagement: 300000,},
  { date: "2024-05-31", avgEngagement: 180000,},
  { date: "2024-06-01", avgEngagement: 180000,},
  { date: "2024-06-02", avgEngagement: 400000,},
  { date: "2024-06-03", avgEngagement: 130000,},
  { date: "2024-06-04", avgEngagement: 490000,},
  { date: "2024-06-05", avgEngagement: 880000,},
  { date: "2024-06-06", avgEngagement: 240000,},
  { date: "2024-06-07", avgEngagement: 330000,},
  { date: "2024-06-08", avgEngagement: 350000,},
  { date: "2024-06-09", avgEngagement: 480000,},
  { date: "2024-06-10", avgEngagement: 150000,},
  { date: "2024-06-11", avgEngagement: 920000,},
  { date: "2024-06-12", avgEngagement: 420000,},
  { date: "2024-06-13", avgEngagement: 810000,},
  { date: "2024-06-14", avgEngagement: 460000,},
  { date: "2024-06-15", avgEngagement: 370000,},
  { date: "2024-06-16", avgEngagement: 310000,},
  { date: "2024-06-17", avgEngagement: 450000,},
  { date: "2024-06-18", avgEngagement: 170000,},
  { date: "2024-06-19", avgEngagement: 310000,},
  { date: "2024-06-20", avgEngagement: 480000,},
  { date: "2024-06-21", avgEngagement: 190000,},
  { date: "2024-06-22", avgEngagement: 370000,},
  { date: "2024-06-23", avgEngagement: 400000,},
  { date: "2024-06-24", avgEngagement: 120000,},
  { date: "2024-06-25", avgEngagement: 110000,},
  { date: "2024-06-26", avgEngagement: 440000,},
  { date: "2024-06-27", avgEngagement: 480000,},
  { date: "2024-06-28", avgEngagement: 190000,},
  { date: "2024-06-29", avgEngagement: 130000,},
  { date: "2024-06-30", avgEngagement: 460000,},
]

const chartConfig = {
  avgEngagement: {
    label: "Average Engagement Time",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function EngagementTrendChart() {
const isMobile = useIsMobile();
const [timeRange, setTimeRange] = React.useState("30")


  //Only weekly chart for mobile devices
    React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7")
    }
  }, [isMobile])

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date("2024-06-30")
    const daysToSubtract = Number(timeRange);

	const startDate = new Date(referenceDate)
	startDate.setDate(startDate.getDate() - daysToSubtract)
	return date >= startDate
  });

  return (
    <Card className="pt-0 h-full">
        <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
            <div className="grid flex-1 gap-1">
                <CardTitle>Engagement Trend</CardTitle>
                <CardDescription className="capitalize">
                    Showing average engagemement for last
                    <span className="font-bold"> (last {timeRange === '7' ? 'week' : timeRange === '30' ? 'month' : timeRange === '90' ? 'quarter' : 'year'})</span>
                </CardDescription>
            </div>
            <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger
                    className="hidden w-40 rounded-lg sm:ml-auto sm:flex"
                    aria-label="Select a value"
                >
                    <SelectValue/>
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                    <SelectItem value="7" className="rounded-lg">
                    Last 7 days
                    </SelectItem>
                    <SelectItem value="30" className="rounded-lg">
                    Last 30 days
                    </SelectItem>
                    <SelectItem value="90" className="rounded-lg">
                    Last 3 months
                    </SelectItem>
                    <SelectItem value="365" className="rounded-lg">
                    Last 12 months
                    </SelectItem>
                </SelectContent>
            </Select>
        </CardHeader>
        <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
            <ChartContainer
            config={chartConfig}
            className="aspect-auto h-62.5 w-full"
            >
                <AreaChart data={filteredData}>
                    <defs>
                        <linearGradient id="fillAvgEngagement" x1="0" y1="0" x2="0" y2="1">
                            <stop
                            offset="5%"
                            stopColor="var(--color-avgEngagement)"
                            stopOpacity={0.8}
                            />
                            <stop
                            offset="95%"
                            stopColor="var(--color-avgEngagement)"
                            stopOpacity={0.1}
                            />
                        </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} />
                    <XAxis
                    dataKey="date"
                    tick={{fill: 'var(--color-foreground)'}}
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    minTickGap={32}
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
                    content={
                        <ChartTooltipContent
                        labelFormatter={(value) => {
                            return new Date(String(value)).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            })
                        }}
                        valueFormatter={(value) => formatAnalyticsTime(Number(value))}
                        indicator="dot"
                        />
                    }
                    />
                    <Area
                    dataKey="avgEngagement"
                    type="natural"
                    fill="url(#fillAvgEngagement)"
                    stroke="var(--color-avgEngagement)"
                    stackId="a"
                    />
                    <ChartLegend content={<ChartLegendContent />} />
                </AreaChart>
            </ChartContainer>
        </CardContent>
    </Card>
  )
}
