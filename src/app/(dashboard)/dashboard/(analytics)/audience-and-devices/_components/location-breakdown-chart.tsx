"use client"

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
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

import { Flag } from "@/components/flags/flag"
import { FaFlag } from "react-icons/fa6"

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
type LocationData = {
    name: string,
    visitors: number
}

const locationData: LocationData[] = [
    {name: "Nepal", visitors: 55420},
    {name: "United States", visitors: 12310},
    {name: "United Kingdom", visitors: 13120},
    {name: "Canada", visitors: 5240},
    {name: "Japan", visitors: 4250},
    {name: "Others", visitors: 1800},
]

// Create a key-value map: { Chrome: 18420, Safari: 7310, ... }
const visitorsByLocation: Record<string, number> = Object.fromEntries(
  locationData.map((item) => [item.name, item.visitors])
);

// Static data for borwser
type Location = {
    name: string
    code: string
    indicatorColor: string
}

const locations: Location[] = [
  { name: "Nepal", code: "np", indicatorColor: "[&>div]:bg-chart-1"},
  { name: "United States", code: "us", indicatorColor: "[&>div]:bg-chart-2"},
  { name: "United Kingdom", code: "gb" , indicatorColor: "[&>div]:bg-chart-3"},
  { name: "Canada", code: "ca" , indicatorColor: "[&>div]:bg-chart-4"},
  { name: "Japan", code: "jp" , indicatorColor: "[&>div]:bg-chart-5"},
  { name: "Others", code: "" , indicatorColor: "[&>div]:bg-chart-6"},
]

const total = locationData.reduce((sum, b) => sum + b.visitors, 0)

export function LocationBreakdownChart({selectedPeriod}: SelectedPeriodProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Top Locations</CardTitle>
            <CardDescription className="flex items-center">
                January - June 2024 <span className="font-bold capitalize ml-1">(Last {selectedPeriod.duration})</span>
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {locations.map(({ name,  code, indicatorColor }) => {
                const percent = Math.round((visitorsByLocation[name]/ total) * 1000) / 10
                return (
                    <div key={name} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 font-medium">
                                <span>
                                    {
                                        code === "" ? 
                                        <FaFlag className="text-muted-foreground size-4"/>
                                        :
                                        <Flag className="size-4" code={`${code}`} format="webp" ratio="1x1"/>
                                    }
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