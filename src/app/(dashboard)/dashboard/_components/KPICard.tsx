import { LucideIcon, TrendingDown, TrendingUp} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { formatAnalyticsTime, formatNumber } from "@/lib/utils"

interface KPICardProps {
    selectedPeriod: {
        id: string,
        title: string,
        value: string,
        duration: string,
    },
     data: {
        title: number,
        description: string,
        badgeTitle: number,
        trending: string,
        remarks: string,
        format: string
        icon: LucideIcon
    }
}


export function KPICard({ selectedPeriod, data }: KPICardProps) {

  return (
    <Card className="@container/card">
        <CardHeader>
            <CardDescription className="capitalize flex gap-2 items-center">
                <span className="bg-accent rounded-full p-2">
                    <data.icon className="text-foreground" style={{width: '24px', height: '24px'}}/> 
                </span>
               {data.description}
            </CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-1">
                {data.format === 'time' ? formatAnalyticsTime(data.title) : 
                data.format === 'count' ? formatNumber(data.title) : `${data.title}%`}
            </CardTitle>
            <CardAction>
                <Badge variant="outline" className={`${data.trending === 'negative' ? 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300' : 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300' }`}>
                    {
                        data.trending === 'negative' ? 
                        (
                            <><TrendingDown/> -</>
                        )
                        :
                        (
                            <><TrendingUp/> +</>
                        )
                    }
                    {data.badgeTitle}%
                </Badge>
            </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
                {data.remarks} for last {selectedPeriod.duration}
                {
                    data.trending === 'negative' ? 
                    (   
                         <TrendingDown className="text-red-700 size-4"/>
                    )
                    :(
                        <>
                            <TrendingUp className="text-green-700 size-4"/>
                        </>
                    )
                }
            </div>
            <div className="text-muted-foreground capitalize">
                Total {data.description} for the <span className="font-bold">(last {selectedPeriod.duration})</span>
            </div>
        </CardFooter>
    </Card>
  )
}
