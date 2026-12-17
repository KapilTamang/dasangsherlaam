
import { CreatePostForm } from "@/app/(dashboard)/features/post/create-post/create-post-form"

export default function CreatePost() {
    return (
        <div className="post-edit">
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 lg:px-6">
                        <div className="page-top flex justify-between items-center mb-4">
                            <div className="page-top-title w-full flex flex-col gap-2">
                            <span className='text-[1.4rem] md:text-[1.5rem] text-foreground font-bold capitalize'>Create Article</span>
                            <span className="border-l-[1.5px] border-l-primary pl-2 text-sm text-muted-foreground capitalize">
                                Create article, save as draft or publish it 
                            </span>
                            </div>
                        </div>
                        <div className="create-post-form">
                            <CreatePostForm/>
                        </div>
                    </div>   
                </div>
            </div>     
        </div>     
    )
}