import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type Variant = "default" | "accent" | "solid" | "sold" | "outline";
const variants: Record<Variant, string> = {
  default: "bg-secondary text-secondary-foreground",
  accent: "bg-accent text-accent-foreground",
  solid: "bg-primary text-primary-foreground",
  sold: "bg-red-600 text-white",
  outline: "border border-border bg-background/70 backdrop-blur",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
