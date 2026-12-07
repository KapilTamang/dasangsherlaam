"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

import { GalleryVertical } from "lucide-react"

import { formatNumber } from "@/lib/utils"

interface SelectedPeriodProps {
    selectedPeriod : {
        id: string,
        title: string,
        value: string,
        duration: string
    }
}

// Fetched data
type ScrollDepthDistributionData = {
    name: string,
    visitors: number
}

const scrollDepthDistributionData: ScrollDepthDistributionData[] = [
    {name: "15%", visitors: 35420},
    {name: "25%", visitors: 19310},
    {name: "50%", visitors: 18120},
    {name: "75%", visitors: 5240},
    {name: "100%", visitors: 1800},
]

// Create a key-value map: { Chrome: 18420, Safari: 7310, ... }
const visitorsByScrollDepth: Record<string, number> = Object.fromEntries(
  scrollDepthDistributionData.map((item) => [item.name, item.visitors])
);

// Static data for borwser
type ScrollDepthDistribution = {
    name: string
    color: string
    indicatorColor: string
}

const scrollDepthDistributions: ScrollDepthDistribution[] = [
  { name: "15%", color: "text-chart-1", indicatorColor: "[&>div]:bg-chart-1"},
  { name: "25%", color: "text-chart-2", indicatorColor: "[&>div]:bg-chart-2"},
  { name: "50%", color: "text-chart-3", indicatorColor: "[&>div]:bg-chart-3"},
  { name: "75%", color: "text-chart-4", indicatorColor: "[&>div]:bg-chart-4"},
  { name: "100%", color: "text-chart-5", indicatorColor: "[&>div]:bg-chart-5"},
]

const total = scrollDepthDistributionData.reduce((sum, b) => sum + b.visitors, 0)

export function ScrollDepthDistributionChart({selectedPeriod}: SelectedPeriodProps) {
  return (
    <Card className="h-full">
        <CardHeader>
            <CardTitle>Screen Depth Distribution</CardTitle>
            <CardDescription className="flex items-center">
                January - June 2024 <span className="font-bold capitalize ml-1">(Last {selectedPeriod.duration})</span>
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {scrollDepthDistributions.map(({ name, color,  indicatorColor }) => {
                const percent = Math.round((visitorsByScrollDepth[name]/ total) * 1000) / 10
                return (
                    <div key={name} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 font-medium">
                                <span>
                                   <GalleryVertical className={`size-4.5 ${color}`}/>
                                </span>
                                <span>
                                    {name}
                                </span>
                            </span>
                            <div className="flex gap-4">
                                <span className="text-muted-foreground">
                                    {formatNumber(Number(visitorsByScrollDepth[name])).toLocaleString()}
                                </span>
                                <span className="font-semibold tabular-nums">
                                    {percent}%
                                </span>
                            </div>
                        </div>
                        <Progress className={`${indicatorColor}`} value={percent} aria-label={`${name} ${percent}%`} />
                    </div>
                )
            })}
        </CardContent>
    </Card>
  )
}