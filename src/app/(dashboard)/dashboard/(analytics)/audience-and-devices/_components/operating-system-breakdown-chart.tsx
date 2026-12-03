"use client"

import type { ComponentType } from "react"
import {
  FaWindows,
  FaApple,
  FaDesktop
} from "react-icons/fa6"

import { DiAndroid } from "react-icons/di";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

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
type OSData = {
    name: string,
    visitors: number
}

const oSData: OSData[] = [
    {name: "Windows", visitors: 30420},
    {name: "MacOS", visitors: 7310},
    {name: "Android", visitors: 3120},
    {name: "IOS", visitors: 2240},
    {name: "Others", visitors: 800},
]

// Create a key-value map: { Chrome: 18420, Safari: 7310, ... }
const visitorsByBrowser: Record<string, number> = Object.fromEntries(
  oSData.map((item) => [item.name, item.visitors])
);

// Static data for borwser
type OS = {
  name: string
  icon: ComponentType<{ className?: string }>
  color: string
  indicatorColor: string
}

const os: OS[] = [
  { name: "Windows", icon: FaWindows, color: "text-[#00A4EF]", indicatorColor: "[&>div]:bg-[#00A4EF]"},
  { name: "MacOS", icon: FaApple, color: "text-[#1D1D1F]", indicatorColor: "[&>div]:bg-[#1D1D1F]"},
  { name: "Android", icon: DiAndroid, color: "text-[#34A853]", indicatorColor: "[&>div]:bg-[#34A853]"},
  { name: "IOS",icon: FaApple, color: "text-[#1D1D1F]", indicatorColor: "[&>div]:bg-[#1D1D1F]"},
  { name: "Others", icon: FaDesktop, color: "text-[#6b7280]", indicatorColor: "[&>div]:bg-[#6b7280]"},
]

const total = oSData.reduce((sum, b) => sum + b.visitors, 0)

export function OperatingSystemBreakdownChart({selectedPeriod}: SelectedPeriodProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Top Browsers</CardTitle>
            <CardDescription className="flex items-center">
                January - June 2024 <span className="font-bold capitalize ml-1">(Last {selectedPeriod.duration})</span>
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
            {os.map(({ name,  icon: Icon, color, indicatorColor }) => {
                const percent = Math.round((visitorsByBrowser[name]/ total) * 1000) / 10
                return (
                    <div key={name} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 font-medium">
                                <Icon className={`size-4 ${color}`} />
                                {name}
                            </span>
                            <div className="flex gap-4">
                                <span className="text-muted-foreground">
                                    {formatNumber(Number(visitorsByBrowser[name])).toLocaleString()}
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