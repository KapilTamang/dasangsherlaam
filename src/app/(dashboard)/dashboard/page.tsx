"use client"

import React from 'react'
import { KPICard} from "./_components/KPICard"
import { TrafficAudienceTrend } from "./_components/traffic-audience-trend.tsx"
import { PeriodSelector } from "./_components/period-selector"
import { ConversionFunnelChart } from './_components/conversion-funnel-chart'
import { TrafficSourceChart } from './_components/traffic-source-chart'
import { AudienceChart } from './_components/audience-chart'
import { UserEngagement } from './_components/user-engagement'
import { TopContent } from './_components/top-content'
import { UserRoundGroup, Binoculars, UserRoundCheck, CalendarDays } from 'lucide-react'
 

export default function Dashboard() {
	//Set state for selected period
	const [selectedPeriod, setSelectedPeriod] = React.useState({
		id: "",
		title: "",
		value: "",
		duration: ""
	});

	const KPICardsData = [
		{
			title: 53400,
			description: 'Toal Visitors',
			badgeTitle: 12.5,
			trending: 'positive',
			remarks: 'Visitors trending up',
            format: 'count',
            icon: UserRoundGroup
		},
		{
			title: 32345,
			description: 'Page Views',
			badgeTitle: 20,
			trending: 'negative',
			remarks: 'Declining audience interests',
            format: 'count',
            icon: Binoculars
		},
		{
			title: 3200,
			description: 'Registrants',
			badgeTitle: 5.2,
			trending: 'positive',
			remarks: 'Decent increment on leads',
            format: 'count',
            icon: UserRoundCheck
		},
		{
			title: 2600,
			description: 'Subscribers',
			badgeTitle: 17,
			trending: 'positive',
			remarks: 'Strong user acquitision',
            format: 'count',
            icon: CalendarDays
		}
	]

    return(
		<div className="dashboard-home">
			<div className="flex flex-1 flex-col">
				<div className="@container/main flex flex-1 flex-col gap-2">
					<div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <div className="page-top mb-2 lg:px-6">
                            <div className="page-top-title w-full flex flex-col gap-2">
                               <span className='text-[1.4rem] md:text-[1.5rem] text-foreground font-bold capitalize'>analytics overview</span>
                               <span className="border-l-[1.5px] border-l-primary pl-2 text-sm text-muted-foreground capitalize">
                                    Key metrics and performance trends at a glance
                                </span>
                            </div>
                        </div>
                        <PeriodSelector getSelectedPeriod={setSelectedPeriod}/>
						<section className="anlaytics-cards">
							<div  className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
								{
								KPICardsData.map((cardData, _index) => (
									<KPICard key={_index} selectedPeriod={selectedPeriod} data={cardData}/>
								))
							}
							</div>
						</section>
						<section className="traffic-audience-trend lg:px-6 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs dark:*:data-[slot=card]:bg-card">
							<TrafficAudienceTrend/>
						</section>
						<section className="conversion-traffic-audience-cards grid grid-cols-1 @xl/main:grid-cols-2 @6xl/main:grid-cols-4 gap-4 lg:px-6 items-stretch 
                            *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs dark:*:data-[slot=card]:bg-card">
							<ConversionFunnelChart selectedPeriod={selectedPeriod}/>
							<AudienceChart selectedPeriod={selectedPeriod}/>
							<TrafficSourceChart selectedPeriod={selectedPeriod}/>
							<UserEngagement selectedPeriod={selectedPeriod}/>
						</section>
						<section className="top-content-table lg:px-6">
							<TopContent selectedPeriod={selectedPeriod}/>
						</section>
					</div>
				</div>
			</div>
		</div>
    )
}