import { cn } from "@/lib/utils";

export default function Divider({className}) {
    return (
        <div className={cn("bg-primary h-1 rounded-md m-auto my-3 w-4/5", className)} />
    )
}