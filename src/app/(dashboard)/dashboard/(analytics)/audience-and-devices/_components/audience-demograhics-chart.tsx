"use client"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AudienceAgeGroupChart } from "./audience-age-group-chart"
import { AudienceGenderChart } from "./audience-gender-chart"

interface SelectedPeriodProps {
    selectedPeriod : {
        id: string,
        title: string,
        value: string,
        duration: string
    }
}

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
                <AudienceAgeGroupChart selectedPeriod={selectedPeriod}/>
            </TabsContent>
            <TabsContent value="gender">
                <AudienceGenderChart selectedPeriod={selectedPeriod}/>
            </TabsContent>
        </Tabs>
    </Card>
  )
}
