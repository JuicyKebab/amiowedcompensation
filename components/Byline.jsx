import Link from "next/link";
import { AUTHOR } from "@/lib/site";
import { VERIFIED } from "@/lib/rules";

// E-E-A-T byline. Empty-safe: renders nothing if no author name is configured.
// `updated` is the date this page's content last changed (pass it per page); VERIFIED is the date
// the compensation amounts were last checked against the regulation. Never an invented date.
export default function Byline({ className = "", updated }) {
  const name = (AUTHOR.name || "").trim();
  if (!name) return null;
  const role = (AUTHOR.role || "").trim();
  const date = updated || VERIFIED;
  return (
    <p className={`text-sm text-slate-500 ${className}`}>
      Written by <Link href={AUTHOR.url} className="underline">{name}</Link>{role ? `, ${role}` : ""}. Last updated{" "}
      <time dateTime={date}>{date}</time>.{date !== VERIFIED ? ` Amounts checked ${VERIFIED}.` : ""}
    </p>
  );
}
