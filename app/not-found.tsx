import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Sentinel Forge",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center p-8 text-center">
      <p className="text-xs uppercase tracking-widest text-zinc-400 mb-4">
        404
      </p>
      <h1 className="text-2xl font-semibold text-zinc-900 mb-2">
        That page does not exist
      </h1>
      <p className="text-zinc-500 text-sm max-w-xs mb-6">
        The address you followed may be out of date or mistyped. Check the URL
        and try again, or go back to the home page.
      </p>
      <Link
        href="/"
        className="text-sm font-medium text-zinc-900 underline underline-offset-4"
      >
        Back to home
      </Link>
    </main>
  );
}
