import React from "react";

export default function Table({
  columns = [],
  data = [],
  rowKey = "id",
  actions,
}) {
  return (
    <table className="w-full bg-white rounded shadow">
      <thead className="bg-gray-200">
        <tr>
          {columns.map((c) => (
            <th key={c.key} className="p-2 text-left">
              {c.title}
            </th>
          ))}
          {actions && <th className="p-2">Actions</th>}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row[rowKey]} className="border-t">
            {columns.map((c) => (
              <td key={c.key} className="p-2">
                {c.render ? c.render(row) : row[c.key]}
              </td>
            ))}
            {actions && <td className="p-2">{actions(row)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
