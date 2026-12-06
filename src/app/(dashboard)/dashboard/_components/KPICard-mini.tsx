"use client"

import { LucideIcon} from "lucide-react"
import { Progress } from "@/components/ui/progress"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"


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
        subtitle: string,
        color: string,
        icon: LucideIcon
    }
}


export function KPICardMini({ selectedPeriod, data }: KPICardProps) {

  return (
    <Card className="@container/card">
        <CardHeader>
            <CardDescription className="capitalize flex gap-2 items-center">
                <span className="bg-accent rounded-full p-2">
                    <data.icon className="text-foreground" style={{width: '20px', height: '20px'}}/> 
                </span>
               {data.description}
            </CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl mt-1">
                <span className={`text-${data.color}`}>{data.title}%</span>
            </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
            <span className="text-sm capitalize">{data.subtitle}</span>
            <Progress className={`[&>div]:bg-${data.color}`} value={data.title}/>
        </CardContent>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="text-muted-foreground capitalize">
                {data.description} for <span className="font-bold">(last {selectedPeriod.duration})</span>
            </div>
        </CardFooter>
    </Card>
  )
}
