"use client"

import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis} from "recharts"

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

import { TrendingUp, TrendingDown} from "lucide-react"

import { formatNumber } from "@/lib/utils"

const chartData = [
	{user: 'visitors', total: 700, percentage: 100, fill: 'var(--color-visitors)'},
	{user: 'registrants', total: 320, percentage: 62, fill: 'var(--color-registrants)'},
	{user: 'subscribers', total: 120, percentage: 18, fill: 'var(--color-subscribers)'},
	{user: 'unconverted', total: 260, percentage: 20, fill: 'var(--color-unconverted)'},
]

var trending = 'positive'
const trendingMargin = '7.6%'

const chartConfig = {
	visitors: {
		label: "Visitors",
		color: "var(--chart-1)",
	},
	registrants: {
		label: "Registrants",
		color: "var(--chart-2)",
	},
	subscribers: {
		label: "Subscribers",
		color: "var(--chart-3)",
	},
	unconverted: {
		label: "Unconverted",
		color: "var(--chart-4)",
	},
} satisfies ChartConfig

interface SelectedPeriodProps  {
    selectedPeriod : {
        id: string,
        title: string,
        value: string,
        duration: string
    }
}

export function ConversionFunnelChart({selectedPeriod}: SelectedPeriodProps) {
  return (
    <Card>
		<CardHeader>
			<CardTitle>Conversion Funnel</CardTitle>
			<CardDescription> January - March 2026 </CardDescription>
		</CardHeader>
		<CardContent>
			<ChartContainer config={chartConfig} className="aspect-square max-h-50 w-full">
				<BarChart
					accessibilityLayer
					data={chartData}
					layout="vertical"
					margin={{
					left: 30,
					right: 40
					}}
				>
					<CartesianGrid horizontal={false} />
					<YAxis
					dataKey="user"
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
                        formatter={(value, name, item) => (
                                <div className="flex w-full flex-wrap items-stretch gap-2">
                                    <div
                                        className="w-1 shrink-0 rounded-xs"
                                        style={{ backgroundColor: item.payload.fill}}
                                    />
                                    <div className="flex flex-1 flex-col justify-between leading-none gap-1.5">
                                        <span className="font-medium text-foreground capitalize">{item.payload.user}</span>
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
                        trending === 'positive' ? `Visitor conversion up by ${trendingMargin} for last ${selectedPeriod.duration}`
                        :
                        `Visitor conversion downb by ${trendingMargin} for last ${selectedPeriod.duration}`
                    }
                    {
                        trending === 'positive' ?
                        <TrendingUp className="w-4 h-4 text-green-700"/>
                        :
                        <TrendingDown className="w-4 h-4 text-red-700"/>
                    }
            </div>
			<div className="capitalize text-muted-foreground">
				Visitor conversion for the <span className="font-bold">(last {selectedPeriod.duration})</span>
			</div>
		</CardFooter>
    </Card>
  )
}
