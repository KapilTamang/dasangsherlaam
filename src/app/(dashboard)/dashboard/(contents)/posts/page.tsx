"use client"

import Link from "next/link"
import { Plus } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { DataTable } from "../../data-table/post-table/data-table"
import {type Blog } from "../../data-table/post-table/columns"
import blogs from "@/data/blogs"

const data: Blog[] = blogs;

export default function Post() {
    //Handlers for action buttons
    const handleView = (blog: Blog) => {
        window.open(`/blogs/${blog.slug}`, '_blank', 'noopener, noreferrer')
    }

    const handleEdit = (blog: Blog) => {
        console.log("edit", blog)
    }

    const handleDelete = (blog: Blog) => {
        console.log("delete", blog)
    }

    return (
        <div className="dashboard-home">
			<div className="flex flex-1 flex-col">
				<div className="@container/main flex flex-1 flex-col gap-2">
					<div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 lg:px-6">
                        <div className="page-top flex justify-between items-center mb-4">
                            <div className="page-top-title w-full flex flex-col gap-2">
                               <span className='text-[1.4rem] md:text-[1.5rem] text-foreground font-bold capitalize'>posts</span>
                               <span className="border-l-[1.5px] border-l-primary pl-2 text-sm text-muted-foreground capitalize">
                                    manage and organize your content 
                                </span>
                            </div>
                            <div className="flex gap-2">
                                <Link href={`/dashboard/posts/create`} className={`capitalize ${buttonVariants()}`}>
                                    <Plus data-icon="inline-start" /> Create New Article
                                </Link>
                            </div>
                        </div>
                        <section className="post-table bg-secondary p-4 md:p-6 rounded-xl">
                            <DataTable 
                            data={data}
                            categoryFilterColumnId="category"
                            categoryFilterLabel="Categories"
                            statusFilterColumnId="status"
                            onView={handleView}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            />
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}