import Link from "next/link";
import Image from "next/image";
import CategoryTag from "../category-tag";

import { CalendarClock, UserPen} from "lucide-react";
import { TfiTimer } from "react-icons/tfi";

import { calculateReadTime, formatShortDate } from "@/lib/utils";

interface cardItem {
    id: number;
    title: string;
    slug: string;
    content: string;
    category: string;
    imageURL: string;
    publishedDate: Date;
    author: string; 
}

interface cardItemProps {
    data: cardItem,
    width: string
}


export default function Card({data, width}: cardItemProps) {
    return (
        <Link href={`/blogs/${data.slug}`}>
            {/* Using inline style for dynamic width */}
            <article className={`card group relative bg-primary md:bg-accent flex flex-col gap-0 md:gap-2 shadow-sm transition-shadow duration-500 ease-in-out`} style={{width: `${width}`}}>
                <figure className="card-image overflow-hidden">
                    <Image className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out`}
                        src={data.imageURL} 
                        alt={data.title}
                        width={1000}
                        height={800}
                        preload
                    />
                </figure>
                 <div className="card-category-tag absolute left-2 top-3">
                    <CategoryTag title={data.category}/>
                </div>
                <div className="card-content relative flex flex-col gap-3 p-4 md:p-4 text-card-featured-foreground md:text-foreground">
                        <span className="absolute right-2 -top-13 flex items-center gap-1 bg-secondary px-1.5 py-1 text-xs text-foreground capitalize mt-2 rounded-sm shadow-lg">
                            <TfiTimer size={14}/>
                            {calculateReadTime(data.content)} min read
                        </span>
                    <header className="card-header text-[1.1rem] lg:text-[1rem] font-extrabold capitalize">
                        <h1 className="line-clamp-3 leading-5 md:leading-6 underline md:no-underline group-hover:underline duration-300">{data.title}</h1>
                    </header>
                    <div className="card-body">
                        <span className="line-clamp-2 text-[0.9rem] md:text-[1rem] leading-5 md:leading-6">
                            {data.content}
                        </span>
                    </div>
                    <footer className="card-footer flex gap-8 text-sm md:text-muted-foreground">
                        <div className="card-footer-date flex items-center gap-1">
                            <CalendarClock size={16}/>
                            <span>
                                {formatShortDate(data.publishedDate)}
                            </span>
                        </div>
                        <div className="card-footer-author flex items-center gap-1">
                            <UserPen size={16}/> 
                            <span>
                                {data.author}
                            </span>
                        </div>
                    </footer>
                </div>
            </article>
        </Link>
    )
}