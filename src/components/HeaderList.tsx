import { formatHeaderValue } from '../utils/formatters'

interface HeaderListProps {
  headers: { name: string; value: string }[]
}

export default function HeaderList({ headers }: HeaderListProps) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
        Headers <span className="text-gray-400 font-normal">({headers.length})</span>
      </h2>
      <div className="bg-gray-50 rounded-lg border border-gray-200 divide-y divide-gray-200">
        {headers.map((header, i) => (
          <div key={i} className="px-4 py-2 flex gap-2">
            <span className="font-mono font-semibold text-gray-700 shrink-0">{header.name}:</span>
            <span className="font-mono text-gray-600 break-all">
              {formatHeaderValue(header.name, header.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
