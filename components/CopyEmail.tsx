"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Copies the email address. Hidden without JavaScript (the mailto link still works), and rendered
 * in the server HTML so nothing shifts on hydration. The result is announced to screen readers.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setMessage("Email address copied.");
    } catch {
      setCopied(false);
      setMessage(`Could not copy. The address is ${email}.`);
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(false);
      setMessage("");
    }, 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="press inline-flex min-h-14 min-w-28 shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-small font-medium text-card-foreground transition-colors duration-fast hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring no-js:hidden"
      >
        <span className="relative size-4" aria-hidden>
          <Copy
            className={`absolute inset-0 size-4 text-muted-foreground transition duration-fast ${copied ? "scale-75 opacity-0" : "opacity-100"}`}
          />
          <Check
            className={`absolute inset-0 size-4 text-primary transition duration-fast ${copied ? "opacity-100" : "scale-75 opacity-0"}`}
          />
        </span>
        <span>{copied ? "Copied" : "Copy"}</span>
        <span className="sr-only"> email address</span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {message}
      </span>
    </>
  );
}
