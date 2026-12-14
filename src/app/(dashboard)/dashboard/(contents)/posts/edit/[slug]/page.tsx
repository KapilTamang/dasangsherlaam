"use client"

import { useParams } from 'next/navigation';
import blogs from '@/data/blogs';
import Error from '@/app/errors/404/page'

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
                                        <span className="border-l-[1.5px] border-l-primary pl-2 text-sm text-muted-foreground capitalize">
                                            edit your article here 
                                            </span>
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