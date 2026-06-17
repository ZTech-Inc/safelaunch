"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyButtonProps = {
  /** The full value copied to the clipboard (not the truncated display form). */
  value: string;
  /** Accessible name, e.g. "Copy owner address". */
  label: string;
  className?: string;
};

/**
 * Copies a value to the clipboard and confirms with a "Copied" tooltip for
 * 1.5 seconds. Uses the async Clipboard API where available and falls back to
 * a hidden-textarea execCommand path on non-secure contexts. The control is a
 * real button with a 44px minimum touch target and a visible warm focus ring.
 */
export function CopyButton({ value, label, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  async function writeClipboard(text: string): Promise<boolean> {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fall through to the legacy path
    }
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-1000px";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }

  async function handleCopy() {
    const ok = await writeClipboard(value);
    if (!ok) return;
    setCopied(true);
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Copied to clipboard" : label}
        className={cn(
          "press-scale inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-floor)]",
          "text-[var(--color-text-muted)] hover:text-[var(--color-accent-teal-deep)]",
          "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
          className,
        )}
      >
        {copied ? (
          <Check className="size-4 text-[var(--color-accent-teal-deep)]" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
      </button>
      <span
        role="status"
        aria-hidden={!copied}
        className={cn(
          "pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap",
          "rounded-[var(--radius-floor)] bg-[var(--color-panel)] px-2 py-1",
          "text-xs font-semibold text-[var(--color-text)]",
          "shadow-[var(--shadow-raised)] ring-1 ring-[var(--color-border)]",
          "transition-opacity duration-[var(--motion-duration-fast)]",
          copied ? "opacity-100" : "opacity-0",
        )}
      >
        Copied
      </span>
    </span>
  );
}
