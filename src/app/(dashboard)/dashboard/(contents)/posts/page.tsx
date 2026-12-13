"use client"

import React from 'react'
import Link from "next/link"
import { useRouter } from 'next/navigation'
import { 
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription

} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import { Progress } from '@/components/ui/progress'

import { Plus, Trash2, Pencil, CircleDashed, Rss } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { DataTable } from "../../data-table/post-table/data-table"
import {type Blog } from "../../data-table/post-table/columns"
import blogs from "@/data/blogs"

import { toast } from 'sonner'

import { createExcerpt } from '@/lib/utils'

const data: Blog[] = blogs;

export default function Post() {
    const router = useRouter();

    //Loading State
    const [isLoading, setIsLoading] = React.useState<boolean>(false)

     //Progress state
    const [progress, setProgress] = React.useState<number>(10);

    //ProgressDialog state
    const [isProgressDialogOpen, setIsProgressDialogOpen] = React.useState<boolean>(false);

    //Edit dialog state
    const [isEditDialogOpen, setIsEditDialogOpen] = React.useState<boolean>(false)

    //Delete dialog state
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState<boolean>(false)

    //Selected blog state
    const [selectedBlog, setSelectedBlog] = React.useState<Blog>()

    React.useEffect(() => {
        if (isLoading) {
            const interval = setInterval(() => {
                setProgress((prev) => Math.min(prev + 20, 90));
            }, 500);

            return () => clearInterval(interval);
        } 
        else {
            const timer = setTimeout(() => {
                setProgress(10);
            }, 1000);   
            
            return () => clearTimeout(timer);
        }
    }, [isLoading, progress]);

    //Handlers for action buttons
    const handleEdit = (blog: Blog) => {
        setIsEditDialogOpen(true)
        setSelectedBlog(blog)
    }

    const handleDelete = (blog: Blog) => {
        setIsDeleteDialogOpen(true)
        setSelectedBlog(blog)
    }

    const performDelete = () => {
        selectedBlog && 
        setIsLoading(true);
        setIsProgressDialogOpen(true);
        //Simulating API call by adding a timer
        const timer = setTimeout(() => {
            toast.success("Article deletion success.")
            setProgress(100);
            setIsLoading(false);
            setIsProgressDialogOpen(false);
            setSelectedBlog(undefined)
        }, 3000);
    }

    const performEdit = () => {
        selectedBlog &&
        router.push(`posts/edit/${selectedBlog.slug}`);
        setSelectedBlog(undefined)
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
                                <Link href={`/dashboard/posts/create`} className={`py-5 capitalize ${buttonVariants()}`}>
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
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            />
                        </section>
                    </div>
                </div>
            </div>
            {
                //Progress dialog 
                <Dialog open={isProgressDialogOpen}>
                    <DialogContent className="sm:max-w-sm" showCloseButton={false}>
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2 font-bold uppercase">
                                <Trash2 className="inline text-destructive" size={20}/>
                                article delete request
                            </DialogTitle>
                            <DialogDescription className="flex items-center gap-2 font-medium capitalize mt-1">
                                <CircleDashed className="inline text-muted-foreground animate-spin" size={16}/>
                                deleting article
                            </DialogDescription>
                            <Progress value={progress} className="w-full h-2 mt-2"/>
                            <DialogDescription className="italic">
                                Please wait while article is being deleted.
                            </DialogDescription>
                        </DialogHeader>
                    </DialogContent>
                </Dialog>
            }
            {
                // Edit alert dialog
                <AlertDialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                                <Pencil />
                            </AlertDialogMedia>
                            <AlertDialogTitle>Are you sure to edit this article?</AlertDialogTitle>
                            <AlertDialogDescription className='w-full leading-5'>
                                {
                                    selectedBlog && 
                                    <span className='flex gap-2'>
                                        <span>
                                            <Rss className="inline text-primary w-4 h-4"/> 
                                        </span>
                                        <span className="flex flex-col items-start gap-3">
                                            <span className='text-md capitalize font-medium'>
                                                {createExcerpt(selectedBlog.title, 80)}
                                            </span>
                                        </span>
                                    </span>
                                }                                
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={performEdit}>Edit</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            }
            {
                // Delete alert dialog
                <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                                <Trash2 />
                            </AlertDialogMedia>
                            <AlertDialogTitle>Are you sure to delete this article?</AlertDialogTitle>
                            <AlertDialogDescription className='w-full leading-5'>
                                {
                                    selectedBlog && 
                                    <span className='flex gap-2'>
                                        <span>
                                            <Rss className="inline text-primary w-4 h-4"/> 
                                        </span>
                                        <span className="flex flex-col items-start gap-3">
                                            <span className='text-md capitalize font-medium'>
                                                {createExcerpt(selectedBlog.title, 80)}
                                            </span>
                                            <span className="text-sm font-light">
                                                Note: Deletion will archive this article. 
                                            </span>
                                        </span>
                                    </span>
                                }
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={performDelete} variant="destructive">Delete</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            }
        </div>
    )
}