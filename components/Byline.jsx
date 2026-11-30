import { AUTHOR } from "@/lib/site";
import { VERIFIED } from "@/lib/rules";

// E-E-A-T byline. Empty-safe: renders nothing if no author name is configured.
// Reuses the existing VERIFIED date constant for "Last updated" — no invented date.
export default function Byline({ className = "" }) {
  const name = (AUTHOR.name || "").trim();
  if (!name) return null;
  const role = (AUTHOR.role || "").trim();
  return (
    <p className={`text-sm text-slate-500 ${className}`}>
      Written by {name}{role ? `, ${role}` : ""}. Last updated {VERIFIED}.
    </p>
  );
}
