"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

import { MonitorSmartphone } from "lucide-react"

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
type ScreenDistributionData = {
    name: string,
    visitors: number
}

const screenDistributionData: ScreenDistributionData[] = [
    {name: "1920x1080", visitors: 35420},
    {name: "1366x768", visitors: 19310},
    {name: "1536x864", visitors: 18120},
    {name: "1440x900", visitors: 5240},
    {name: "Others", visitors: 1800},
]

// Create a key-value map: { Chrome: 18420, Safari: 7310, ... }
const visitorsByLocation: Record<string, number> = Object.fromEntries(
  screenDistributionData.map((item) => [item.name, item.visitors])
);

// Static data for borwser
type ScreenDistribution = {
    name: string
    color: string
    indicatorColor: string
}

const screenDistributions: ScreenDistribution[] = [
  { name: "1920x1080", color: "text-chart-1", indicatorColor: "[&>div]:bg-chart-1"},
  { name: "1366x768", color: "text-chart-2", indicatorColor: "[&>div]:bg-chart-2"},
  { name: "1536x864", color: "text-chart-3", indicatorColor: "[&>div]:bg-chart-3"},
  { name: "1440x900", color: "text-chart-4", indicatorColor: "[&>div]:bg-chart-4"},
  { name: "Others", color: "text-[#6b7280]", indicatorColor: "[&>div]:bg-[#6b7280]"},
]

const total = screenDistributionData.reduce((sum, b) => sum + b.visitors, 0)

export function ScreenResoulutionDistributionChart({selectedPeriod}: SelectedPeriodProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Screen Resolution Distribution</CardTitle>
            <CardDescription className="flex items-center">
                January - June 2024 <span className="font-bold capitalize ml-1">(Last {selectedPeriod.duration})</span>
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {screenDistributions.map(({ name, color,  indicatorColor }) => {
                const percent = Math.round((visitorsByLocation[name]/ total) * 1000) / 10
                return (
                    <div key={name} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 font-medium">
                                <span>
                                   <MonitorSmartphone className={`${color}`} size={20}/>
                                </span>
                                <span>
                                    {name}
                                </span>
                            </span>
                            <div className="flex gap-4">
                                <span className="text-muted-foreground">
                                    {formatNumber(Number(visitorsByLocation[name])).toLocaleString()}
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