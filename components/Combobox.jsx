"use client";
import { useId, useMemo, useRef, useState } from "react";
import { field } from "@/components/ui";

// Accessible combobox (ARIA 1.2 editable combobox with list autocomplete). No dependencies.
// options: [{ value, label, detail, keywords }]. Controlled via value (selected option value or "").
export default function Combobox({ label, hint, placeholder, options, value, onSelect, emptyText = "No match. Try a different spelling.", maxShown = 50, className = "", describedBy, invalid }) {
  const uid = useId();
  const listId = `${uid}-list`;
  const hintId = `${uid}-hint`;
  const selected = options.find((o) => o.value === value);
  const [text, setText] = useState(selected ? selected.label : "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  const matches = useMemo(() => {
    const q = text.trim().toLowerCase();
    if (!q || (selected && selected.label === text)) return options.slice(0, maxShown);
    const scored = [];
    for (const o of options) {
      const hay = `${o.value} ${o.label} ${o.detail || ""} ${o.keywords || ""}`.toLowerCase();
      if (!hay.includes(q)) continue;
      const v = o.value.toLowerCase();
      const rank = v === q ? 0 : v.startsWith(q) ? 1 : o.label.toLowerCase().startsWith(q) ? 2 : 3;
      scored.push([rank, o]);
    }
    scored.sort((a, b) => a[0] - b[0]);
    return scored.slice(0, maxShown).map((s) => s[1]);
  }, [text, options, selected, maxShown]);

  const optId = (i) => `${uid}-opt-${i}`;
  const safeActive = Math.min(active, Math.max(matches.length - 1, 0));

  function choose(o) {
    setText(o.label);
    setOpen(false);
    onSelect(o.value);
  }

  function onKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) { setOpen(true); return; }
      setActive(Math.min(safeActive + 1, matches.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(Math.max(safeActive - 1, 0));
    } else if (e.key === "Enter") {
      if (open && matches[safeActive]) { e.preventDefault(); choose(matches[safeActive]); }
    } else if (e.key === "Escape") {
      if (open) { e.preventDefault(); setOpen(false); }
    }
  }

  const showList = open;
  return (
    <div className={`relative block text-sm ${className}`}>
      <label htmlFor={`${uid}-input`} className="font-medium text-slate-700">{label}</label>
      <input
        ref={inputRef}
        id={`${uid}-input`}
        type="text"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && matches[safeActive] ? optId(safeActive) : undefined}
        aria-describedby={[hint ? hintId : null, describedBy].filter(Boolean).join(" ") || undefined}
        aria-invalid={invalid ? true : undefined}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder={placeholder}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setOpen(true);
          setActive(0);
          if (value) onSelect("");
        }}
        onFocus={(e) => { setOpen(true); e.target.select(); }}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        className={field}
      />
      <ul
        id={listId}
        role="listbox"
        aria-label={label}
        hidden={!showList}
        className="absolute z-20 mt-1 max-h-72 w-full overflow-auto rounded-md border border-slate-300 bg-white shadow-lg"
      >
        {matches.map((o, i) => (
          <li
            key={o.value}
            id={optId(i)}
            role="option"
            aria-selected={o.value === value}
            onMouseDown={(e) => { e.preventDefault(); choose(o); }}
            onMouseEnter={() => setActive(i)}
            className={`flex min-h-11 cursor-pointer flex-col justify-center px-3 py-1.5 ${i === safeActive ? "bg-sky-100 text-slate-900" : "text-slate-800"}`}
          >
            <span className="font-medium">{o.label}</span>
            {o.detail && <span className="text-sm text-slate-600">{o.detail}</span>}
          </li>
        ))}
        {matches.length === 0 && <li role="presentation" className="min-h-11 px-3 py-3 text-slate-600">{emptyText}</li>}
      </ul>
      {hint && <span id={hintId} className="mt-1 block text-sm text-slate-600">{hint}</span>}
    </div>
  );
}
