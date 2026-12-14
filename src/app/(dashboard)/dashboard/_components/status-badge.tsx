import { Badge } from "@/components/ui/badge"

interface StatusProps {
    status: string
}

export function StatusBadge({status}: StatusProps) {
    return(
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
}