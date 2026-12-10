const fmt = (n) => n.toLocaleString("en-GB");
const combined = (r) => r.pctLate3h + r.pctCancelled;

// Delay/cancellation table for CAA punctuality rows. sort: "combined" (worst first) or "none" (keep order).
// cell(r) may return a link or label for the first column.
export default function DelayTable({ caption, rows, first, sort = "combined", cell = (r) => r.name }) {
  const list = sort === "combined" ? [...rows].sort((a, b) => combined(b) - combined(a)) : rows;
  return (
    <div className="mt-4 overflow-x-auto" role="region" aria-label={caption} tabIndex={0}>
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-slate-300 text-slate-700">
            <th scope="col" className="py-2 pr-3">{first}</th>
            <th scope="col" className="py-2 pr-3 text-right">Arrivals</th>
            <th scope="col" className="py-2 pr-3 text-right">3h+ late</th>
            <th scope="col" className="py-2 pr-3 text-right">Cancelled</th>
            <th scope="col" className="py-2 pr-3 text-right">Combined</th>
            <th scope="col" className="py-2 text-right">Avg delay</th>
          </tr>
        </thead>
        <tbody>
          {list.map((r) => (
            <tr key={r.name} className="border-b border-slate-200">
              <th scope="row" className="py-2 pr-3 font-medium text-slate-900">{cell(r)}</th>
              <td className="py-2 pr-3 text-right tabular-nums">{fmt(r.flights)}</td>
              <td className="py-2 pr-3 text-right tabular-nums">{r.pctLate3h.toFixed(2)}%</td>
              <td className="py-2 pr-3 text-right tabular-nums">{r.pctCancelled.toFixed(2)}%</td>
              <td className="py-2 pr-3 text-right font-semibold tabular-nums">{combined(r).toFixed(2)}%</td>
              <td className="py-2 text-right tabular-nums">{r.avgDelayMin} min</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
