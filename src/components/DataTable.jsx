export const DataTable = ({ columns, rows, empty = 'No records found.' }) => (
  <div className="table-wrap">
    <table className="w-full min-w-[720px] text-left text-sm">
      <thead className="bg-slate-100 text-xs uppercase text-slate-500 dark:bg-slate-900 dark:text-slate-400">
        <tr>{columns.map((column) => <th key={column.key} className="px-4 py-3 font-bold">{column.header}</th>)}</tr>
      </thead>
      <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
        {!rows?.length && (
          <tr><td className="px-4 py-8 text-center text-slate-500 dark:text-slate-400" colSpan={columns.length}>{empty}</td></tr>
        )}
        {rows?.map((row, index) => (
          <tr key={row._id || row.id || index} className="bg-white transition hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700/70">
            {columns.map((column) => <td key={column.key} className="px-4 py-3 text-slate-700 dark:text-slate-200">{column.render ? column.render(row) : row[column.key]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
