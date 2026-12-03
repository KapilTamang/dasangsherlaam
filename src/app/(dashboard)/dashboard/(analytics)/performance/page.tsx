"use client"

import React from 'react';
import { PeriodSelector } from '../../_components/period-selector';
import { KPICard } from './_components/KPICard';
import { LCPChart } from './_components/LCP-chart';
import { INPChart } from './_components/INP-chart';
import { CLSChart } from './_components/CLS-chart';
import { TopPerformanceContent } from './_components/top-performance-content';
import { TopPerformanceCategory } from './_components/top-performance-category';
import {Loader, Timer, SquareMousePointer, PictureInPicture} from 'lucide-react'

export default function Performance() {
   //Set state for selected period
    const [selectedPeriod, setSelectedPeriod] = React.useState({
        id: "",
        title: "",
        value: "",
        duration: ""
    });

    const KPICardData = [
        {
            title: 1700,
            description: 'Average Page Load',
            performance: 'positive',
            badgeTitle: 2.2,
            remarks: 'Overall good performance. Slight improvement',
            indicator: 'good',
            icon: Loader
        },
        {
            title: 2340,
            description: 'LCP (Largest Contentful Paint)',
            performance: 'positive',
            badgeTitle: 2.3,
            remarks: 'Decent loading performance. Improving performance',
            indicator: 'good',
            icon: Timer
        },
        {
            title: 300,
            description: 'INP (Interaction to Next Paint)',
            performance: 'negative',
            badgeTitle: 1.3,
            remarks: 'Need improvement for better performance, slight declination',
            indicator: 'moderate',
             icon: SquareMousePointer
        },
        {
            title: 0.35,
            description: 'CLS (Cumulative Layout Shift)',
            performance: 'negative',
            badgeTitle: 0.3,
            remarks: 'Poor visual stability, need immediate attention! Bad performance',
            indicator: 'poor',
             icon: PictureInPicture
        },
    ]
    return (
       <div className="dashboard-analytics-reader-traffic">
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <div className="page-top mb-2 lg:px-6">
                            <div className="page-top-title w-full flex flex-col gap-2">
                                <span className='text-[1.4rem] md:text-[1.5rem] text-foreground font-bold capitalize'>performance</span>
                                <span className="border-l-[1.5px] border-l-primary pl-2 text-sm text-muted-foreground capitalize">
                                    data driven insights and indicators for performance
                                </span>
                            </div>
                        </div>
                        <PeriodSelector getSelectedPeriod={setSelectedPeriod}/>
                        <section className="kpi-cards-analytics">
                            <div  className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
                                {
                                    KPICardData.map((cardData, _index) => (
                                        <KPICard key={_index} data={cardData}/>
                                    ))
                                }
                            </div>
                        </section>
                        <section className="performance-trend-LCP-INP-CLS">
                             <div  className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-3 dark:*:data-[slot=card]:bg-card">
                                <LCPChart/>
                                <INPChart/>
                                <CLSChart/>
                             </div>
                        </section>
                        <section className="top-performance-content lg:px-6">
                            <TopPerformanceContent selectedPeriod={selectedPeriod}/>
                        </section>
                        <section className="top-performance-content lg:px-6">
                            <TopPerformanceCategory selectedPeriod={selectedPeriod}/>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}