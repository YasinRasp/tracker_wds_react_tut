import type { ComponentProps } from "react"
import { twMerge } from "tailwind-merge";

type Variant = "primary" | "secondary" | "ghost-destructive";
type ButtonProps = {
    variant?: Variant,
} & ComponentProps<"button">;

export function Button({variant = "primary", className, ...props } : ButtonProps){
    return <button
    {...props}
    className = {twMerge(`transition-color rounded px-3 py-1 disabled:opacity-30 disabled:cursor-not-allowed`,getVariantStyle(variant),className)}
    />
};


function getVariantStyle(variant: Variant){
    switch (variant) {
        case "primary":
            return "bg-blue-600 hover:bg-blue-500"
        case "secondary":
            return "bg-zinc-700 hover:bg-zinc-600 text-zinc-400"        
        case "ghost-destructive":
            return "hover:bg-red-700 text-red-700 hover:text-red-100"
        default:
            throw new Error(`invalid variant property ${variant satisfies never}`);
    }
};