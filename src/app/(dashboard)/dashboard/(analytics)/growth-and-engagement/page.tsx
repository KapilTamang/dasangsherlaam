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
			remarks: 'Declining user traffics',
            format: 'count',
            icon: UserRoundGroup
		},
		{
			title: 22400,
			description: 'New Visitors',
			badgeTitle: 3.5,
			trending: 'positive',
			remarks: 'New visitors trending up',
            format: 'count',
            icon: UserRoundPlus
		},
		{
			title: 10500,
			description: 'Returning Visitors',
			badgeTitle: 8.4,
			trending: 'positive',
			remarks: 'Strong user retention',
            format: 'count',
            icon: RefreshCcw
        },
		{
			title: 8.5,
			description: 'Growth Rate',
			badgeTitle: 2,
			trending: 'positive',
			remarks: 'Strong user acquitision',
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
                         <section className="anlaytics-cards">
                            <div  className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
                                {
                                    KPICardData.map((cardData, _index) => (
                                        <KPICard key={_index} selectedPeriod={selectedPeriod} data={cardData}/>
                                    ))
                                }
                            </div>
                        </section>
                    </div> 
                </div>
            </div>
        </div>
    )
}