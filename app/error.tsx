"use client";

import { useEffect } from "react";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorBoundary({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center p-8 text-center">
      <p className="text-xs uppercase tracking-widest text-zinc-400 mb-4">
        Something went wrong
      </p>
      <h1 className="text-2xl font-semibold text-zinc-900 mb-2">
        We ran into a problem
      </h1>
      <p className="text-zinc-500 text-sm max-w-xs mb-6">
        The page could not load correctly. This is on us, not you. Refreshing
        usually fixes it; if it keeps happening, reach out and we will sort it.
      </p>
      <button
        onClick={reset}
        className="text-sm font-medium text-zinc-900 underline underline-offset-4"
      >
        Try again
      </button>
    </main>
  );
}
