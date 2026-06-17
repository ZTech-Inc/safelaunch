"use client";

import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { XIcon } from "lucide-react";

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

/*
 * Warm semi-opaque backdrop. oklch(0 0 0 / 0.5) is a neutral dark scrim;
 * we intentionally keep it neutral here because the backdrop sits behind
 * the dialog panel and its only job is to dim the page, not carry brand warmth.
 */
function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50",
        "bg-[oklch(0_0_0_/_0.5)]",
        "duration-[var(--motion-duration-base)] data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  );
}

/*
 * Centered modal panel.
 * Desktop: centered overlay, max-width 560px.
 * Mobile (below sm breakpoint): full-width, bottom-anchored sheet
 *   via bottom-0 / translate-x-0 / rounded-b-none, no vertical centering.
 */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          /* Base: full-width bottom sheet on mobile */
          "fixed bottom-0 left-0 z-50 w-full outline-none",
          "rounded-t-[var(--radius-card)] rounded-b-none",
          "bg-[var(--color-panel)] text-[var(--color-text)]",
          "p-[clamp(1.25rem,3vw,2rem)]",
          "shadow-[var(--shadow-seated)]",
          /* Entry/exit: slide up on mobile */
          "duration-[var(--motion-duration-base)]",
          "data-open:animate-in data-open:slide-in-from-bottom-4 data-open:fade-in-0",
          "data-closed:animate-out data-closed:slide-out-to-bottom-4 data-closed:fade-out-0",
          /* Desktop (sm+): centered overlay */
          "sm:bottom-auto sm:left-1/2 sm:top-1/2",
          "sm:-translate-x-1/2 sm:-translate-y-1/2",
          "sm:max-w-[560px]",
          "sm:rounded-[var(--radius-card)]",
          "sm:data-open:slide-in-from-bottom-0 sm:data-open:zoom-in-95",
          "sm:data-closed:slide-out-to-bottom-0 sm:data-closed:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                variant="icon"
                className="press-scale absolute right-3 top-3"
                size="icon-sm"
              />
            }
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 pr-8", className)}
      {...props}
    />
  );
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean;
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "mt-6 flex flex-col-reverse gap-2 border-t border-[var(--color-border)] pt-4",
        "sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="ghost" />}>
          Close
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "font-heading text-[var(--font-size-title,1.375rem)] font-semibold leading-[var(--line-height-title,1.2)] text-[var(--color-text)]",
        className
      )}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-sm text-[var(--color-text-muted)]",
        className
      )}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
