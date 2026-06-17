import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  theme?: "dark" | "light" | "neutral";
}

export function Section({ className, theme, children, ...props }: SectionProps) {
  return (
    <section
      data-theme={theme}
      className={cn(
        "w-full py-[clamp(3rem,7vw,6rem)]",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
