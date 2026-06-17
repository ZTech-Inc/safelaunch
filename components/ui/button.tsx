"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // Base: pill shape, no stock shadcn look, SafeLaunch tokens throughout
  [
    "inline-flex shrink-0 items-center justify-center gap-2",
    "font-sans font-semibold whitespace-nowrap select-none",
    "rounded-[var(--radius-pill)]",
    "border border-transparent",
    "transition-[background-color,color,box-shadow,transform]",
    "duration-[var(--motion-duration-fast)]",
    "[transition-timing-function:var(--motion-ease-out)]",
    // Focus: warm green-teal ring, never default browser blue
    "outline-none focus-visible:ring-0",
    "focus-visible:shadow-[var(--shadow-focus-ring)]",
    // Disabled: clearly unclickable, muted opacity
    "disabled:pointer-events-none disabled:opacity-45",
    // Icons
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        // Primary: deep green-teal fill, cream label; on hover warms to brighter green
        primary: [
          "bg-[var(--color-accent-teal-deep)] text-[var(--color-cream-text)]",
          "px-8 py-4",
          "hover:bg-[var(--color-accent-teal)] hover:text-[var(--color-ground-dark)]",
          "hover:-translate-y-0.5",
          "active:translate-y-0",
        ].join(" "),
        // Secondary: honey fill, dark label
        secondary: [
          "bg-[var(--color-honey)] text-[var(--color-ground-dark)]",
          "px-8 py-4",
          "hover:bg-[var(--color-honey-deep)] hover:text-[var(--color-ground-dark)]",
          "hover:-translate-y-0.5",
          "active:translate-y-0",
        ].join(" "),
        // Ghost: transparent, hairline border, used for quieter routes
        ghost: [
          "bg-transparent border-[var(--color-border)] text-[var(--color-text)]",
          "px-7 py-3.5",
          "hover:border-[var(--color-accent-teal)] hover:text-[var(--color-accent-teal)]",
        ].join(" "),
        // Ghost on dark: cream text, adjusts border to dark border token
        "ghost-dark": [
          "bg-transparent border-[var(--color-border-dark)] text-[var(--color-cream-text)]",
          "px-7 py-3.5",
          "hover:border-[var(--color-accent-teal)] hover:text-[var(--color-accent-teal)]",
        ].join(" "),
        // Danger: coral, for destructive confirmations only (rare)
        danger: [
          "bg-[var(--color-coral)] text-[var(--color-panel)]",
          "px-8 py-4",
          "hover:bg-[var(--color-coral-deep)]",
        ].join(" "),
        // Icon button shell (no bg, use with press-scale utility)
        icon: [
          "bg-transparent text-[var(--color-text-muted)]",
          "hover:text-[var(--color-text)]",
          "p-2",
        ].join(" "),
        // Shadcn default fallback (maps to primary for backward compat)
        default: [
          "bg-[var(--color-accent-teal-deep)] text-[var(--color-cream-text)]",
          "px-8 py-4",
          "hover:bg-[var(--color-accent-teal)] hover:text-[var(--color-ground-dark)]",
          "hover:-translate-y-0.5",
          "active:translate-y-0",
        ].join(" "),
        // Shadcn outline fallback
        outline: [
          "bg-transparent border-[var(--color-border)] text-[var(--color-text)]",
          "px-7 py-3.5",
          "hover:border-[var(--color-accent-teal)] hover:text-[var(--color-accent-teal)]",
        ].join(" "),
        // Shadcn link fallback
        link: [
          "bg-transparent text-[var(--color-accent-teal)]",
          "underline-offset-4 hover:underline",
          "p-0",
        ].join(" "),
        // Shadcn destructive fallback
        destructive: [
          "bg-[var(--color-coral)] text-[var(--color-panel)]",
          "px-8 py-4",
          "hover:bg-[var(--color-coral-deep)]",
        ].join(" "),
      },
      size: {
        default: "h-12 text-sm",
        sm: "h-9 text-xs px-6 py-2",
        lg: "h-14 text-base px-10 py-4",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-xs": "size-7 text-xs",
        "icon-lg": "size-12",
        xs: "h-7 text-xs px-4 py-1",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "primary",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
