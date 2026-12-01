"use client"

import { TrendingUp} from "lucide-react"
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

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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

const chartDataAgeGroup = [
  { ageGroup: "18-24", users: 850, percentage: 17, fill: 'var(--chart-1)'},
  { ageGroup: "25-34", users: 1500, percentage: 30, fill: 'var(--chart-2)'},
  { ageGroup: "35-44", users: 750, percentage: 15, fill: 'var(--chart-3)'},
  { ageGroup: "45-54", users: 1000, percentage: 20, fill: 'var(--chart-4)'},
  { ageGroup: "55-64", users: 500, percentage: 10, fill: 'var(--chart-5)'},
  { ageGroup: "65+", users: 400, percentage: 8, fill: 'var(--chart-6)'},
]

var trendingAgeGroup = '25-34'
const trendingMarginAgeGroup = '30'

const chartConfigAgeGroup = {
  users: {
    label: "Users",
  },
} satisfies ChartConfig

// Chart data for gender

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

export function AudienceDemographicsChart({selectedPeriod} : SelectedPeriodProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Audience Demographics</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <Tabs defaultValue="ageGroup">
            <TabsList className="mr-auto">
                <TabsTrigger value="ageGroup">Age Group</TabsTrigger>
                <TabsTrigger value="gender">Gender</TabsTrigger>
            </TabsList>
            <TabsContent value="ageGroup">
                <CardContent>
                    <ChartContainer config={chartConfigAgeGroup}>
                        <BarChart
                            accessibilityLayer
                            data={chartDataAgeGroup}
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
                        {trendingAgeGroup} age group trending highest by {trendingMarginAgeGroup}% this {selectedPeriod.duration} <TrendingUp className="h-4 w-4 text-green-700" />
                    </div>
                    <div className="font-medium text-muted-foreground capitalize">
                        Audience breakdown by age group for <span className="font-bold"> (last {selectedPeriod.duration})</span>
                    </div>
                </CardFooter>
            </TabsContent>
            <TabsContent value="gender">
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
                        {trendingGender} audience trending highest by {trendingMarginGender}% this {selectedPeriod.duration} <TrendingUp className="h-4 w-4 text-green-700" />
                    </div>
                    <div className="font-medium text-muted-foreground capitalize">
                        Audience breakdown by gender for <span className="font-bold"> (last {selectedPeriod.duration})</span>
                    </div>
                </CardFooter>
            </TabsContent>
        </Tabs>
    </Card>
  )
}
