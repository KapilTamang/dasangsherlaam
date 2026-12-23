

import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function Category() {
    return(
        <div className="dashboard-posts">
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 lg:px-6">
                        <div className="page-top flex justify-between items-center mb-4">
                            <div className="page-top-title w-full flex flex-col gap-2">
                                <span className='text-[1.4rem] md:text-[1.5rem] text-foreground font-bold capitalize'>Categories</span>
                                <span className="border-l-[1.5px] border-l-primary pl-2 text-sm text-muted-foreground capitalize">
                                    manage and organize categories 
                                </span>
                            </div>
                            <div className="flex gap-2">
                                <Link href={`/dashboard/categories/create`} className={`capitalize ${buttonVariants()}`}>
                                    <Plus data-icon="inline-start" /> Create New Category
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}