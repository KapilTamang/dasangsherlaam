"use client"

import React from 'react'
import { PeriodSelector } from "../../_components/period-selector";
import { KPICard } from '../../_components/KPICard';
import { UserRoundGroup, UserRoundPlus, RefreshCcw, ChartNoAxesCombined } from 'lucide-react';

const KPICardData = [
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
                                        KPICardData.map((cardData, _index) => (
                                            <KPICard key={_index} selectedPeriod={selectedPeriod} data={cardData}/>
                                        ))
                                    }
                                </div>
                            </div>
                            <div className="audience-growth grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @5xl/main:grid-cols-3 dark:*:data-[slot=card]:bg-card">
                                <div className="audience-growth-chart bg-chart-1 col-span-1 @5xl/main:col-span-2">
                                    chart
                                </div>
                                <div className="visitor-acquisition-audience-retention grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-1 dark:*:data-[slot=card]:bg-card col-span-1">
                                    <div className="visitor-acquisition bg-chart-2">
                                        acquisition
                                    </div>
                                    <div className="audience-retention bg-chart-3">
                                        retention
                                    </div>
                                </div>
                            </div>
                        </section>
                        <section className="engagement-analytics flex flex-col gap-4 md:gap-6 lg:px-6">
                            <div className='border-l-2 border-l-chart-3 pl-2 text-[1rem] md:text-[1.2rem] text-foreground font-bold capitalize'>
                                Engagement analtytics
                            </div>
                            <div className="anlaytics-cards">
                                <div  className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
                                    {
                                        KPICardData.map((cardData, _index) => (
                                            <KPICard key={_index} selectedPeriod={selectedPeriod} data={cardData}/>
                                        ))
                                    }
                                </div>
                            </div>
                            <div className="fsf">
                                sdfsfd
                            </div>
                            <div className="fsf">
                                sdfsfd
                            </div>
                        </section>
                    </div> 
                </div>
            </div>
        </div>
    )
}