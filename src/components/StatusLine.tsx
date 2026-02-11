import { statusColor } from '../utils/formatters'

interface StatusLineProps {
  httpVersion: string
  statusCode: number
  statusText: string
}

export default function StatusLine({ httpVersion, statusCode, statusText }: StatusLineProps) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Status</h2>
      <div className={`inline-block px-4 py-2 rounded-lg font-mono text-lg font-bold ${statusColor(statusCode)}`}>
        {httpVersion} {statusCode} {statusText}
      </div>
    </div>
  )
}
