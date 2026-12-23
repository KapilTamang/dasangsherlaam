import Link  from 'next/link';
import Image from 'next/image';
import CategoryTag from '../category-tag';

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
    type: string,
}

export default function CardRow({data, type} : cardItemProps) {
    return(
        <Link className={`flex-1 py-0 md:py-2 md:last-of-type:border-b-0 md:border-b md:border-foreground/20 ${type === 'exclusive' ? 'border-none' : ''}`} href={`/blogs/${data.slug}`}>
            <article className="card group flex gap-0 md:gap-3 px-2 md:px-0 bg-primary md:bg-transparent">
                <figure className="card-image flex flex-1 md:w-full md:h-full overflow-hidden items-start my-4 md:my-0 mt-6 md:mt-1">
                    <Image className="w-full h-auto object-contain group-hover:scale-110 duration-500 ease-in-out" 
                        src={data.imageURL ?? ''} 
                        alt={data.title}
                        width={110}
                        height={60}
                        preload
                    />
                </figure>
                <div className="card-content flex flex-2 flex-col items-start gap-2 md:gap-2.5 text-card-featured-foreground md:text-card-thumbnail-foreground p-4 md:p-0">
                    <header className="card-header text-xl font-bold">
                        <div className="category-tag block md:hidden">
                            <CategoryTag title={data.category}/>
                        </div>
                        <h1 className="underline md:no-underline md:group-hover:underline text-[1rem] md:text-[0.9rem] leading-6 md:leading-5 capitalize duration-300">
                            {data.title}
                        </h1>
                    </header>
                    <footer className="card-footer flex flex-col gap-2.5 md:text-muted-foreground text-sm">
                        <div className="category-tag hidden md:block">
                            <span className="bg-primary text-card-featured-foreground px-2 py-1 text-xs capitalize">
                                {data.category}
                            </span>
                        </div>
                        <div className="card-footer-date flex gap-3">
                            <span>
                                {formatShortDate(data.publishedDate)}
                            </span>
                           <span className="flex items-center gap-1">
                                <TfiTimer size={14}/>
                                <span>
                                    {calculateReadTime(data.content)} min read
                                </span>
                           </span>
                        </div>
                    </footer>
                </div>
            </article>
        </Link>
    )
}