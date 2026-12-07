"use client"

import React from 'react'
import { PeriodSelector } from "../../_components/period-selector";
import { KPICard } from '../../_components/KPICard';
import { UserRoundGroup, UserRoundPlus, RefreshCcw, ChartNoAxesCombined, UserPlus, 
    ClockCheck, View, SquareMousePointer, Waypoints
} from 'lucide-react';
import { KPICardMini } from '../../_components/KPICard-mini';
import { AudienceGrowthChart } from './_components/audience-growth-chart';
import { EngagementTrendChart } from './_components/engagement-trend-chart';
import { ScrollDepthDistributionChart } from './_components/scroll-depth-distribution-chart';

const KPICardDataGrowth = [
    {
        title: 32345,
        description: 'Total Visitors',
        badgeTitle: 20,
        trending: 'negative',
        remarks: 'Traffic trending down',
        format: 'count',
        icon: UserRoundGroup
    },
    {
        title: 22400,
        description: 'New Visitors',
        badgeTitle: 3.5,
        trending: 'positive',
        remarks: 'User acquisition slightly trending up',
        format: 'count',
        icon: UserRoundPlus
    },
    {
        title: 10500,
        description: 'Returning Visitors',
        badgeTitle: 8.4,
        trending: 'positive',
        remarks: 'User retention strongly trending up',
        format: 'count',
        icon: RefreshCcw
    },
    {
        title: 8.5,
        description: 'Growth Rate',
        badgeTitle: 2,
        trending: 'positive',
        remarks: 'Traffic growth slightly trending up',
        format: 'percentage',
        icon: ChartNoAxesCombined
    }
]

const KPICardDataEngagement = [
    {
        title: 450000,
        description: 'Average Engagement Time',
        badgeTitle: 9,
        trending: 'negative',
        remarks: 'User engagement trending down',
        format: 'time',
        icon: ClockCheck
    },
    {
        title: 3.5,
        description: 'Pages Per Session',
        badgeTitle: 7.5,
        trending: 'positive',
        remarks: 'Website exploring trending up',
        format: 'count',
        icon: View
    },
    {
        title: 9.5,
        description: 'Interaction Rate',
        badgeTitle: 2.4,
        trending: 'positive',
        remarks: 'User activity slightly trending up',
        format: 'percentage',
        icon: SquareMousePointer
    },
    {
        title: 8.5,
        description: 'Bounce Rate',
        badgeTitle: 2,
        trending: 'positive',
        remarks: 'Bounce rate slightly trending up',
        format: 'percentage',
        icon: Waypoints
    }
]

const KPICardMiniData = [
    {
        title: 65,
        description: 'Vistor Acquisition',
        subtitle: 'New visitor ratio',
        color: 'chart-1',
        icon: UserPlus
    },
    {
        title: 31.5,
        description: 'Visitor Retention',
        subtitle: 'Returning visitor rate',
        color: 'chart-2',
        icon: RefreshCcw
    }
] 

export default function GrowthAndEngagement() {
    //Set state for selected period
    const [selectedPeriod, setSelectedPeriod] = React.useState({
        id: "",
        title: "",
        value: "",
        duration: ""
    });

    return (
         <div className="dashboard-analytics-growth-and-engagement">
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <div className="page-top mb-2 lg:px-6">
                            <div className="page-top-title w-full flex flex-col gap-2">
                                <span className='text-[1.4rem] md:text-[1.5rem] text-foreground font-bold capitalize'>
                                    growth and engagement
                                </span>
                                <span className="border-l-[1.5px] border-l-primary pl-2 text-sm text-muted-foreground capitalize">
                                    Track audience growth, user interaction, user engagement and trends.
                                </span>
                            </div>
                        </div>
                        <PeriodSelector getSelectedPeriod={setSelectedPeriod}/>
                        <section className="growth-analytics flex flex-col gap-4 md:gap-6 lg:px-6">
                            <div className='border-l-2 border-l-chart-2 pl-2 text-[1rem] md:text-[1.2rem] text-foreground font-bold capitalize'>
                                growth analtytics
                            </div>
                            <div className="anlaytics-cards">
                                <div  className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
                                    {
                                        KPICardDataGrowth.map((cardData, _index) => (
                                            <KPICard key={_index} selectedPeriod={selectedPeriod} data={cardData}/>
                                        ))
                                    }
                                </div>
                            </div>
                            <div className="audience-growth grid grid-cols-1 gap-4 @5xl/main:grid-cols-4">
                                <div className="audience-growth-chart col-span-1 @5xl/main:col-span-3 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs dark:*:data-[slot=card]:bg-card">
                                    <AudienceGrowthChart/>
                                </div>
                                <div className="visitor-acquisition-audience-retention grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-1 dark:*:data-[slot=card]:bg-card col-span-1">
                                    {
                                        KPICardMiniData.map((cardData, _index) => (
                                            <KPICardMini key={_index} selectedPeriod={selectedPeriod} data={cardData}/>
                                        ))
                                    }
                                </div>
                            </div>
                        </section>
                        <section className="growth-analytics flex flex-col gap-4 md:gap-6 lg:px-6 mt-4 md:mt-6">
                            <div className='border-l-2 border-l-chart-3 pl-2 text-[1rem] md:text-[1.2rem] text-foreground font-bold capitalize'>
                                Engagement analtytics
                            </div>
                            <div className="anlaytics-cards">
                                <div  className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
                                    {
                                        KPICardDataEngagement.map((cardData, _index) => (
                                            <KPICard key={_index} selectedPeriod={selectedPeriod} data={cardData}/>
                                        ))
                                    }
                                </div>
                            </div>
                            <div className="engagement-trend-scroll-depth grid grid-cols-1 gap-4 @5xl/main:grid-cols-4">
                                <div className="engagement-trend-chart col-span-1 @5xl/main:col-span-3 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs dark:*:data-[slot=card]:bg-card">
                                    <EngagementTrendChart/>
                                </div>
                                <div className="scroll-depth-distribution col-span-1 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs dark:*:data-[slot=card]:bg-card">
                                    <ScrollDepthDistributionChart selectedPeriod={selectedPeriod}/>
                                </div>
                            </div>
                        </section>
                    </div> 
                </div>
            </div>
        </div>
    )
}