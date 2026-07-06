export default function Table({ columns, data }) {
  return (
    <table className="w-full text-sm">
      <thead className="bg-gray-50 text-muted border-b">
        <tr>
          {columns.map(col => (
            <th key={col.key} className="text-left px-6 py-4">{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map(row => (
          <tr key={row.id} className="border-b last:border-0 hover:bg-gray-50">
            {columns.map(col => (
              <td key={col.key} className="px-6 py-4">{row[col.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}