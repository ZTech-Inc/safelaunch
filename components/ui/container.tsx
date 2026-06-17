import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Container({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,5vw,3rem)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
