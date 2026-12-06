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

import { formatNumber } from "@/lib/utils"

const chartData = [
  { date: "2024-04-01", newVisitors: 222, returningVisitors: 150 },
  { date: "2024-04-02", newVisitors: 97, returningVisitors: 180 },
  { date: "2024-04-03", newVisitors: 167, returningVisitors: 120 },
  { date: "2024-04-04", newVisitors: 242, returningVisitors: 260 },
  { date: "2024-04-05", newVisitors: 373, returningVisitors: 290 },
  { date: "2024-04-06", newVisitors: 301, returningVisitors: 340 },
  { date: "2024-04-07", newVisitors: 245, returningVisitors: 180 },
  { date: "2024-04-08", newVisitors: 409, returningVisitors: 320 },
  { date: "2024-04-09", newVisitors: 59, returningVisitors: 110 },
  { date: "2024-04-10", newVisitors: 261, returningVisitors: 190 },
  { date: "2024-04-11", newVisitors: 327, returningVisitors: 350 },
  { date: "2024-04-12", newVisitors: 292, returningVisitors: 210 },
  { date: "2024-04-13", newVisitors: 342, returningVisitors: 380 },
  { date: "2024-04-14", newVisitors: 137, returningVisitors: 220 },
  { date: "2024-04-15", newVisitors: 120, returningVisitors: 170 },
  { date: "2024-04-16", newVisitors: 138, returningVisitors: 190 },
  { date: "2024-04-17", newVisitors: 446, returningVisitors: 360 },
  { date: "2024-04-18", newVisitors: 364, returningVisitors: 410 },
  { date: "2024-04-19", newVisitors: 243, returningVisitors: 180 },
  { date: "2024-04-20", newVisitors: 89, returningVisitors: 150 },
  { date: "2024-04-21", newVisitors: 137, returningVisitors: 200 },
  { date: "2024-04-22", newVisitors: 224, returningVisitors: 170 },
  { date: "2024-04-23", newVisitors: 138, returningVisitors: 230 },
  { date: "2024-04-24", newVisitors: 387, returningVisitors: 290 },
  { date: "2024-04-25", newVisitors: 215, returningVisitors: 250 },
  { date: "2024-04-26", newVisitors: 75, returningVisitors: 130 },
  { date: "2024-04-27", newVisitors: 383, returningVisitors: 420 },
  { date: "2024-04-28", newVisitors: 122, returningVisitors: 180 },
  { date: "2024-04-29", newVisitors: 315, returningVisitors: 240 },
  { date: "2024-04-30", newVisitors: 454, returningVisitors: 380 },
  { date: "2024-05-01", newVisitors: 165, returningVisitors: 220 },
  { date: "2024-05-02", newVisitors: 293, returningVisitors: 310 },
  { date: "2024-05-03", newVisitors: 247, returningVisitors: 190 },
  { date: "2024-05-04", newVisitors: 385, returningVisitors: 420 },
  { date: "2024-05-05", newVisitors: 481, returningVisitors: 390 },
  { date: "2024-05-06", newVisitors: 498, returningVisitors: 520 },
  { date: "2024-05-07", newVisitors: 388, returningVisitors: 300 },
  { date: "2024-05-08", newVisitors: 149, returningVisitors: 210 },
  { date: "2024-05-09", newVisitors: 227, returningVisitors: 180 },
  { date: "2024-05-10", newVisitors: 293, returningVisitors: 330 },
  { date: "2024-05-11", newVisitors: 335, returningVisitors: 270 },
  { date: "2024-05-12", newVisitors: 197, returningVisitors: 240 },
  { date: "2024-05-13", newVisitors: 197, returningVisitors: 160 },
  { date: "2024-05-14", newVisitors: 448, returningVisitors: 490 },
  { date: "2024-05-15", newVisitors: 473, returningVisitors: 380 },
  { date: "2024-05-16", newVisitors: 338, returningVisitors: 400 },
  { date: "2024-05-17", newVisitors: 499, returningVisitors: 420 },
  { date: "2024-05-18", newVisitors: 315, returningVisitors: 350 },
  { date: "2024-05-19", newVisitors: 235, returningVisitors: 180 },
  { date: "2024-05-20", newVisitors: 177, returningVisitors: 230 },
  { date: "2024-05-21", newVisitors: 82, returningVisitors: 140 },
  { date: "2024-05-22", newVisitors: 81, returningVisitors: 120 },
  { date: "2024-05-23", newVisitors: 252, returningVisitors: 290 },
  { date: "2024-05-24", newVisitors: 294, returningVisitors: 220 },
  { date: "2024-05-25", newVisitors: 201, returningVisitors: 250 },
  { date: "2024-05-26", newVisitors: 213, returningVisitors: 170 },
  { date: "2024-05-27", newVisitors: 420, returningVisitors: 460 },
  { date: "2024-05-28", newVisitors: 233, returningVisitors: 190 },
  { date: "2024-05-29", newVisitors: 78, returningVisitors: 130 },
  { date: "2024-05-30", newVisitors: 340, returningVisitors: 280 },
  { date: "2024-05-31", newVisitors: 178, returningVisitors: 230 },
  { date: "2024-06-01", newVisitors: 178, returningVisitors: 200 },
  { date: "2024-06-02", newVisitors: 470, returningVisitors: 410 },
  { date: "2024-06-03", newVisitors: 103, returningVisitors: 160 },
  { date: "2024-06-04", newVisitors: 439, returningVisitors: 380 },
  { date: "2024-06-05", newVisitors: 88, returningVisitors: 140 },
  { date: "2024-06-06", newVisitors: 294, returningVisitors: 250 },
  { date: "2024-06-07", newVisitors: 323, returningVisitors: 370 },
  { date: "2024-06-08", newVisitors: 385, returningVisitors: 320 },
  { date: "2024-06-09", newVisitors: 438, returningVisitors: 480 },
  { date: "2024-06-10", newVisitors: 155, returningVisitors: 200 },
  { date: "2024-06-11", newVisitors: 92, returningVisitors: 150 },
  { date: "2024-06-12", newVisitors: 492, returningVisitors: 420 },
  { date: "2024-06-13", newVisitors: 81, returningVisitors: 130 },
  { date: "2024-06-14", newVisitors: 426, returningVisitors: 380 },
  { date: "2024-06-15", newVisitors: 307, returningVisitors: 350 },
  { date: "2024-06-16", newVisitors: 371, returningVisitors: 310 },
  { date: "2024-06-17", newVisitors: 475, returningVisitors: 520 },
  { date: "2024-06-18", newVisitors: 107, returningVisitors: 170 },
  { date: "2024-06-19", newVisitors: 341, returningVisitors: 290 },
  { date: "2024-06-20", newVisitors: 408, returningVisitors: 450 },
  { date: "2024-06-21", newVisitors: 169, returningVisitors: 210 },
  { date: "2024-06-22", newVisitors: 317, returningVisitors: 270 },
  { date: "2024-06-23", newVisitors: 480, returningVisitors: 530 },
  { date: "2024-06-24", newVisitors: 132, returningVisitors: 180 },
  { date: "2024-06-25", newVisitors: 141, returningVisitors: 190 },
  { date: "2024-06-26", newVisitors: 434, returningVisitors: 380 },
  { date: "2024-06-27", newVisitors: 448, returningVisitors: 490 },
  { date: "2024-06-28", newVisitors: 149, returningVisitors: 200 },
  { date: "2024-06-29", newVisitors: 103, returningVisitors: 160 },
  { date: "2024-06-30", newVisitors: 446, returningVisitors: 400 },
]

const chartConfig = {
  newVisitors: {
    label: "New Visitors",
    color: "var(--chart-1)",
  },
  returningVisitors: {
    label: "Returning Visitors",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function AudienceGrowthChart() {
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
                <CardTitle>Audience Growth Chart</CardTitle>
                <CardDescription className="capitalize">
                    Showing visitor acquisition and retention for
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
                        <linearGradient id="fillNewVisitors" x1="0" y1="0" x2="0" y2="1">
                            <stop
                            offset="5%"
                            stopColor="var(--color-newVisitors)"
                            stopOpacity={0.8}
                            />
                            <stop
                            offset="95%"
                            stopColor="var(--color-newVisitors)"
                            stopOpacity={0.1}
                            />
                        </linearGradient>
                        <linearGradient id="fillReturningVisitors" x1="0" y1="0" x2="0" y2="1">
                            <stop
                            offset="5%"
                            stopColor="var(--color-returningVisitors)"
                            stopOpacity={0.8}
                            />
                            <stop
                            offset="95%"
                            stopColor="var(--color-returningVisitors)"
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
                        valueFormatter={(value) => formatNumber(Number(value))}
                        indicator="dot"
                        />
                    }
                    />
                    <Area
                    dataKey="newVisitors"
                    type="natural"
                    fill="url(#fillNewVisitors)"
                    stroke="var(--color-newVisitors)"
                    stackId="a"
                    />
                    <Area
                    dataKey="returningVisitors"
                    type="natural"
                    fill="url(#fillReturningVisitors)"
                    stroke="var(--color-returningVisitors)"
                    stackId="a"
                    />
                    <ChartLegend content={<ChartLegendContent />} />
                </AreaChart>
            </ChartContainer>
        </CardContent>
    </Card>
  )
}
