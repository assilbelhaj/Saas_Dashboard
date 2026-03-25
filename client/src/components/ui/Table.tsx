import { cn } from '../../utils/cn'

export function Table({
  columns,
  rows,
  className,
}: {
  columns: Array<{ key: string; header: string; className?: string }>
  rows: Array<Record<string, React.ReactNode>>
  className?: string
}) {
  return (
    <div className={cn('overflow-auto rounded-xl border border-slate-200/60 dark:border-white/10', className)}>
      <table className="min-w-full border-collapse text-left text-sm">
        <thead className="bg-slate-50 text-slate-600 dark:bg-white/[0.04] dark:text-slate-300">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className={cn('whitespace-nowrap px-4 py-3 font-semibold', c.className)}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white/70 text-slate-900 dark:bg-transparent dark:text-slate-200">
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-slate-200/60 dark:border-white/10">
              {columns.map((c) => (
                <td key={c.key} className={cn('whitespace-nowrap px-4 py-3', c.className)}>
                  {r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

