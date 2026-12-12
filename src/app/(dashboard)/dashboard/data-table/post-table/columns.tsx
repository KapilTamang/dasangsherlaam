"use client"

import {
  createColumnHelper,
  sortFn_basic,
} from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, Eye, Pencil, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { features } from "./features"
import { createExcerpt } from "@/lib/utils"

export type Blog = {
    id: number
    title: string
    slug: string
    category: string
    publishedDate: Date
    updatedDate: Date
    status: string
}

export type BlogActions = {
  onView: (blog: Blog) => void
  onEdit: (blog: Blog) => void
  onDelete: (blog: Blog) => void
}

type Props = {
    column: any;
    title: string;
    sorted: false | 'asc' | 'desc'
}

const columnHelper = createColumnHelper<typeof features, Blog>()

function SortableHeader({
    column,
    title,
    sorted
}: Props) {

const canSort = column.getCanSort()

    return (
    
    canSort ? 
    (
        <Button
        size="sm"
        className="-ml-3 h-8 bg-transparent hover:bg-transparent text-foreground"
        onClick={column.getToggleSortingHandler()}
        >
                {title}
                {sorted === "asc" ? (
                    <ArrowUp className="ml-2 h-4 w-4" />
                ) : sorted === "desc" ? (
                    <ArrowDown className="ml-2 h-4 w-4" />
                ) : 
                ( <ArrowUpDown className="ml-2 h-4 w-4 opacity-50" />
            )}
        </Button>
    ):
    (
        <span className="h-8 pointer-events-none">
            {title}
        </span>
    )
    
  )
}

export const getColumns = ({
    onView,
    onEdit,
    onDelete,
    }: BlogActions) => columnHelper.columns([
        columnHelper.accessor("id", {
            header: ({ column }) => <SortableHeader column={column} title="SN" sorted={false}/>,
            enableSorting: false
        }),
        columnHelper.accessor("title", {
            header: ({ column }) => <SortableHeader column={column} title="Article" sorted={false}/>,
            cell: ({getValue}) => {
                return createExcerpt(getValue(), 60)
            },
            enableSorting: false
        }),
        columnHelper.accessor("category", {
            header: ({ column }) => <SortableHeader column={column} title="Category" sorted={false}/>,
            enableSorting: false
        }),
        columnHelper.accessor("status", {
            header: ({ column }) => <SortableHeader column={column} title="Status" sorted={false}/>,
            cell: ({getValue}) => {
                const status = getValue()
                return (
                    <>
                        {   
                            status === 'published' && 
                            <Badge className="flex items-center gap-1.5 bg-green-600/20 text-foreground/80">
                                    <span className="h-2 w-2 rounded-full bg-green-700"/> {status}
                            </Badge> 
                        }
                        {   
                            status === 'draft' && 
                            <Badge className="flex items-center gap-1.5 bg-yellow-500/20 text-foreground/80">
                                    <span className="h-2 w-2 rounded-full bg-yellow-600"/> {status}
                            </Badge> 
                        }
                        {   
                            status === 'archived' && 
                            <Badge className="flex items-center gap-1.5 bg-foreground/10 text-muted-foreground">
                                    <span className="h-2 w-2 rounded-full bg-foreground/70"/> {status}
                            </Badge> 
                        }
                    </>
                )
            },
            enableSorting: false,
        }),
        columnHelper.accessor("updatedDate", {
            header: ({ column }) => <SortableHeader column={column} title="Updated At" sorted={column.getIsSorted()}/>,
            cell: ({getValue}) => {
                const date = new Date(getValue())
                return date.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                })
            },
            sortFn: sortFn_basic,
        }),
        columnHelper.accessor("publishedDate", {
            header: ({ column }) => <SortableHeader column={column} title="Published At" sorted={column.getIsSorted()}/>,
            cell: ({getValue}) => {
                const date = new Date(getValue())
                return date.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                })
            },
            sortFn: sortFn_basic,
        }),
    // Actions column
    columnHelper.display({
        id: "actions",
        header: () => (
            <div className="text-center">
                Actions
            </div>
        ),
        cell: ({ row }) => {
            const blog = row.original

            return (
                <div className="flex items-center justify-end gap-1">
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 px-2"
                        onClick={() => onView(blog)}
                        aria-label="View article"
                    >
                        <Eye className="h-4 w-4" />
                        <span className="sr-only md:not-sr-only">
                            view
                        </span>
                    </Button>

                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 px-2"
                        onClick={() => onEdit(blog)}
                        aria-label="Edit article"
                    >
                        <Pencil className="h-4 w-4" />
                        <span className="sr-only md:not-sr-only">
                            Edit
                        </span>
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2 text-destructive hover:text-destructive"
                        onClick={() => onDelete(blog)}
                        aria-label="Delete article"
                    >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only md:not-sr-only">
                            Delete
                        </span>
                    </Button>
                </div>
            )
        },
    }),
])
