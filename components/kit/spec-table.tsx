import type { Table } from "@/lib/machines";

// Spec table: Paper header band, hairline rules, figures in mono.
export function SpecTable({ table, caption }: { table: Table; caption?: string }) {
  const numeric = new Set(table.numeric ?? []);

  return (
    <div className="min-w-0">
      <div className="overflow-x-auto border-y border-hairline bg-white">
        <table className="w-full min-w-[36rem] border-collapse text-left text-[0.9375rem]">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead className="bg-paper">
            <tr>
              {table.columns.map((column) => (
                <th key={column} scope="col" className="label px-4 py-3 font-normal whitespace-nowrap">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-t border-hairline">
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-4 py-2.5 align-top ${
                      numeric.has(cellIndex) ? "font-mono text-[0.875rem] whitespace-nowrap" : ""
                    } ${cellIndex === 0 ? "text-ink" : "text-graphite"}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
