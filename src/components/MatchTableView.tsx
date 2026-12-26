import React from 'react';
import type { MatchTable } from '../types/exam';
import { RichText } from './RichText';

interface MatchTableViewProps {
  table: MatchTable;
}

export const MatchTableView: React.FC<MatchTableViewProps> = ({ table }) => {
  if (!table.rows || table.rows.length === 0) return null;

  return (
    <div className="my-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-100/80 text-xs font-semibold uppercase tracking-wide text-slate-700">
            <th className="px-3.5 py-2.5 border-r border-slate-200">
              {table.leftHeader || 'सूची-I'}
            </th>
            <th className="px-3.5 py-2.5">{table.rightHeader || 'सूची-II'}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {table.rows.map((row, idx) => (
            <tr key={idx} className={idx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'}>
              <td className="px-3.5 py-2.5 border-r border-slate-200 text-slate-800">
                <RichText text={row.left} />
              </td>
              <td className="px-3.5 py-2.5 text-slate-800">
                <RichText text={row.right} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
