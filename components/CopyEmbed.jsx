"use client";
import { useState } from "react";

export default function CopyEmbed({ snippet }) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet);
    } catch {
      // Fallback for browsers without async clipboard: select the textarea.
      const ta = document.getElementById("embed-snippet");
      if (ta) { ta.select(); document.execCommand("copy"); }
    }
    setCopied(true);
    setStatus("Embed code copied to clipboard");
    setTimeout(() => { setCopied(false); setStatus(""); }, 2000);
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-900">Copy &amp; paste this where you want it to appear</span>
        <button
          onClick={copy}
          className="shrink-0 inline-flex min-h-11 items-center rounded-md bg-sky-700 px-4 text-sm font-semibold text-white hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        >
          {copied ? "Copied!" : "Copy code"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="sr-only">{status}</p>
      <textarea
        id="embed-snippet"
        aria-label="Embed code for the EU261 calculator"
        readOnly
        rows={5}
        onClick={(e) => e.currentTarget.select()}
        className="mt-3 w-full resize-none rounded-md border border-slate-200 bg-white p-3 font-mono text-xs text-slate-700"
        value={snippet}
      />
    </div>
  );
}
