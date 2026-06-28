import { cn } from "@/lib/utils";
import { Loader2Icon } from "lucide-react";
import { ReactNode } from "react";

export function LoadingSwap({ isLoading, children, className }: {isLoading: boolean, children: ReactNode, className?: string}) {
    return (
        <div className="grid w-full items-center justify-items-center">
            <div className={cn("col-start-1 col-end-1 row-start-1 row-end-1", className, isLoading ? "visible" : "invisible")}>
                <Loader2Icon className="animate-spin" />
            </div>
            <div className={cn("col-start-1 col-end-1 row-start-1 row-end-1", className, isLoading ? "invisible" : "visible")}>
                {children}
            </div>
        </div>
    )
}