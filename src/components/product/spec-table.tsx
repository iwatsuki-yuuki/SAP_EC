import type { Spec } from "@/lib/types";

export function SpecTable({ specs }: { specs: Spec[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <table className="w-full text-sm">
        <tbody>
          {specs.map((s, i) => (
            <tr key={s.label} className={i % 2 === 0 ? "bg-white" : "bg-paper"}>
              <th className="w-40 border-b border-line px-4 py-3 text-left align-top font-semibold text-muted">
                {s.label}
              </th>
              <td className="border-b border-line px-4 py-3 text-ink">{s.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
