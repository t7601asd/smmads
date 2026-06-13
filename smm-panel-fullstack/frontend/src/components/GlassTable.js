"use client";

export default function GlassTable({ headers, children }) {
  return (
    <div className="w-full overflow-hidden border border-[rgba(153,135,252,0.15)] rounded-xl glass-panel">
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[rgba(153,135,252,0.06)] border-b border-[rgba(153,135,252,0.15)]">
              {headers.map((h, i) => (
                <th 
                  key={i} 
                  className="px-6 py-4 text-xs font-bold text-gray-300 uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(153,135,252,0.1)]">
            {children}
          </tbody>
        </table>
      </div>
    </div>
  );
}
