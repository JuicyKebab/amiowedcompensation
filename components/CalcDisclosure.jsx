"use client";
import { useEffect, useRef } from "react";

// Collapsible route calculator. Opens itself when the page is reached via #calculator.
export default function CalcDisclosure({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const open = () => {
      if (window.location.hash === "#calculator" && ref.current) ref.current.open = true;
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return (
    <details ref={ref} className="rounded-xl border border-slate-200 bg-white p-4">
      <summary className="flex min-h-11 cursor-pointer items-center font-medium text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">
        Flight older than 6 months, or no flight number? Work it out by route
      </summary>
      {children}
    </details>
  );
}
