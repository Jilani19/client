
import React from 'react';
export const DataGrid = ({ columns, data }: any) => (
  <table className="w-full border-collapse">
    <thead>
      <tr className="border-b">{columns.map((c: any) => <th key={c.key} className="p-2 text-left">{c.label}</th>)}</tr>
    </thead>
    <tbody>
      {data.map((row: any, i: number) => (
        <tr key={i} className="border-b hover:bg-slate-50">
          {columns.map((c: any) => <td key={c.key} className="p-2">{row[c.key]}</td>)}
        </tr>
      ))}
    </tbody>
  </table>
);
