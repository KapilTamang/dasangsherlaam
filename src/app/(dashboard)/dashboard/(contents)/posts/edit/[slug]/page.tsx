"use client"

import { useParams } from 'next/navigation';
import blogs from '@/data/blogs';
import Error from '@/app/errors/404/page'
import { formatShortDate } from '@/lib/utils';

export default function EditPost() {
    const params = useParams()
    const slug = params.slug

    const currentBlog = blogs.find((blog) => blog.slug === slug);

    return (
        <>
            {
                currentBlog ?
                (
                    <div className="post-edit">
                        <div className="flex flex-1 flex-col">
                            <div className="@container/main flex flex-1 flex-col gap-2">
                                <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 lg:px-6">
                                    <div className="page-top flex justify-between items-center mb-4">
                                        <div className="page-top-title w-full flex flex-col gap-2">
                                            <span className='text-[1.4rem] md:text-[1.5rem] text-foreground font-bold capitalize'>Edit Article</span>
                                            <div className="flex items-center gap-4 border-l-[1.5px] border-l-primary pl-2 text-sm text-muted-foreground capitalize">
                                                <span>ID #{currentBlog.id}</span>
                                                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground"></span>
                                                <span>Last updated - {formatShortDate(currentBlog.updatedDate)}</span>
                                                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground"></span>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        {currentBlog.title}
                                    </div>
                                </div>   
                            </div>
                        </div>     
                    </div> 
                ):
                (
                    <Error/>
                )  
            }
        </>
    )
}