import { GOVERNANCE_ROWS } from '../data/siteData';

export function ResponsibilityTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-base">
        <thead className="border-b border-line text-sm font-semibold text-plum-900">
          <tr>
            <th className="py-5 pr-6">Responsabilidade da OPERADigi</th>
            <th className="py-5">Responsabilidade do contratante</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {GOVERNANCE_ROWS.map((row) => (
            <tr key={row.operadigi}>
              <td className="py-5 pr-6 leading-relaxed text-plum-900">{row.operadigi}</td>
              <td className="py-5 leading-relaxed text-ink-muted">{row.client}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
