import { cn } from "@/lib/utils";

export default function Divider({className}) {
    return (
        <div className={cn("h-1 w-[75vw] bg-accent/50 rounded-full mx-auto mt-4", className)} />
    )
}