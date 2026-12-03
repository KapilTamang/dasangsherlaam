"use client"

import type { ComponentType } from "react"
import {
  FaChrome,
  FaEdge,
  FaFirefoxBrowser,
  FaOpera,
  FaSafari,
  FaGlobe
} from "react-icons/fa6"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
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
type BrowserData = {
    name: string,
    visitors: number
}

const browserData: BrowserData[] = [
    {name: "Chrome", visitors: 31420},
    {name: "Safari", visitors: 7310},
    {name: "Edge", visitors: 3120},
    {name: "Firefox", visitors: 2240},
    {name: "Opera", visitors: 1250},
    {name: "Other", visitors: 800},
]

// Create a key-value map: { Chrome: 18420, Safari: 7310, ... }
const visitorsByBrowser: Record<string, number> = Object.fromEntries(
  browserData.map((item) => [item.name, item.visitors])
);

// Static data for borwser
type Browser = {
  name: string
  icon: ComponentType<{ className?: string }>
  color: string
  indicatorColor: string
}

const browsers: Browser[] = [
  { name: "Chrome", icon: FaChrome, color: "text-[#1AA260]", indicatorColor: "[&>div]:bg-[#1AA260]"},
  { name: "Safari", icon: FaSafari, color: "text-[#0FB5EE]", indicatorColor: "[&>div]:bg-[#0FB5EE]"},
  { name: "Edge", icon: FaEdge, color: "text-[#3277BC]", indicatorColor: "[&>div]:bg-[#3277BC]"},
  { name: "Firefox",icon: FaFirefoxBrowser, color: "text-[#FF7139]", indicatorColor: "[&>div]:bg-[#FF7139]"},
  { name: "Opera", icon: FaOpera, color: "text-[#FF1B2D]", indicatorColor: "[&>div]:bg-[#FF1B2D]"},
  { name: "Other", icon: FaGlobe, color: "text-[#6b7280]", indicatorColor: "[&>div]:bg-[#6b7280]"},
]

var trendingBrowser = 'Google Chrome'
const trendingMarginBrowser = '68.1'

const total = browserData.reduce((sum, b) => sum + b.visitors, 0)

export function BrowserBreakdownChart({selectedPeriod}: SelectedPeriodProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Top Browsers</CardTitle>
            <CardDescription className="flex justify-between items-center">
                <span>
                    January - June 2024 <span className="font-bold capitalize">(Last {selectedPeriod.duration})</span>
                </span>
                <span className="bg-accent text-foreground border p-1.5 rounded-md">
                    Total Visitors - {formatNumber(Number(total))}
                </span>
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
            {browsers.map(({ name,  icon: Icon, color, indicatorColor }) => {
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