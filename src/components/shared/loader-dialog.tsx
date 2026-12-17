"use client"

import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from '@/components/ui/dialog';
import { Progress } from '../ui/progress';
import { LucideIcon } from 'lucide-react';

interface loaderDialogProps {
    isDialogOpen: boolean,
    IconTitle: LucideIcon,
    IconDescription: LucideIcon,
    title: string,
    descriptionBody: string,
    descriptionFooter: string,
    progress: number
}
export function LoaderDialog({isDialogOpen, IconTitle, IconDescription, title, descriptionBody, descriptionFooter, progress}: loaderDialogProps) {
    return(
        <Dialog open={isDialogOpen}>
            <DialogContent className="sm:max-w-sm" showCloseButton={false}>
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 font-bold uppercase">
                        <IconTitle className="inline text-primary" size={20}/>
                        {title}
                    </DialogTitle>
                    <DialogDescription className="flex items-center gap-2 font-medium capitalize mt-1">
                        <IconDescription className="inline text-muted-foreground animate-spin" size={16}/>
                        {descriptionBody}
                    </DialogDescription>
                    <Progress value={progress} className="w-full h-2 mt-2"/>
                    <DialogDescription className="italic">
                        {descriptionFooter}
                    </DialogDescription>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}