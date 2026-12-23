import Link  from 'next/link';
import CategoryTag from '../category-tag';

import { CalendarClock} from 'lucide-react';
import { TfiTimer } from "react-icons/tfi";

import { calculateReadTime, formatShortDate } from '@/lib/utils';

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
}

export default function CardText({data} : cardItemProps) {
    return(
        <Link className="py-0 md:py-2 first-of-type:border-t-0 last-of-type:border-b-0 md:border-b md:border-foreground/20" href={`/blogs/${data.slug}`}>
            <article className="card group flex items-start bg-primary md:bg-transparent">
                <div className="card-content flex flex-2 md:flex-3 flex-col items-start gap-2 text-card-featured-foreground md:text-card-thumbnail-foreground p-4 md:p-0">
                    <header className="card-header text-xl font-bold">
                        <div className="category-tag block md:hidden">
                            <CategoryTag title={data.category}/>
                        </div>
                        <h1 className="underline md:no-underline md:group-hover:underline text-[1rem] md:text-[0.9rem] leading-6 md:leading-5 capitalize duration-300">
                            {data.title}
                        </h1>
                    </header>
                    <footer className="card-footer flex flex-col gap-2 md:text-foreground text-sm capitalize">
                        {/* <div className="card-footer-author">
                            by {data.author}
                        </div> */}
                        <div className="card-footer-date-time flex gap-4 text-sm text-muted-foreground">
                            <span className="flex gap-1 items-center">
                                <CalendarClock size={16}/>
                                {formatShortDate(data.publishedDate)}
                            </span>
                            <span className="flex gap-1 items-center">
                                <TfiTimer size={14}/>
                                {calculateReadTime(data.content)} min read
                            </span>
                        </div>
                    </footer>
                </div>
            </article>
        </Link>
    )
}