const CONTENT_TYPE_LABELS: Record<string, string> = {
  'application/json': 'JSON',
  'text/html': 'HTML',
  'text/plain': 'Plain Text',
  'text/css': 'CSS',
  'text/xml': 'XML',
  'application/xml': 'XML',
  'application/javascript': 'JavaScript',
  'text/javascript': 'JavaScript',
  'image/png': 'PNG Image',
  'image/jpeg': 'JPEG Image',
  'application/pdf': 'PDF',
}

export function statusColor(code: number): string {
  if (code < 200) return 'text-gray-600 bg-gray-100'
  if (code < 300) return 'text-green-700 bg-green-100'
  if (code < 400) return 'text-blue-700 bg-blue-100'
  if (code < 500) return 'text-amber-700 bg-amber-100'
  return 'text-red-700 bg-red-100'
}

// export function humanSize(bytes: number): string {
//   if (bytes < 1024) return `${bytes} B`
//   if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
//   return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
// }
export function humanSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function contentTypeLabel(value: string): string {
  const mimeType = value.split(';')[0].trim().toLowerCase()
  return CONTENT_TYPE_LABELS[mimeType] ?? mimeType
}

export function formatHeaderValue(name: string, value: string): React.ReactNode {
  const lower = name.toLowerCase()

  if (lower === 'date') {
    const parsed = new Date(value)
    if (!isNaN(parsed.getTime())) {
      return (
        <>
          {parsed.toLocaleString()}{' '}
          <span className="text-gray-400">({value})</span>
        </>
      )
    }
  }

  if (lower === 'content-type') {
    const label = contentTypeLabel(value)
    return (
      <>
        <span className="font-semibold">{label}</span>{' '}
        <span className="text-gray-400">({value})</span>
      </>
    )
  }

  if (lower === 'content-length') {
    const bytes = parseInt(value, 10)
    if (!isNaN(bytes)) {
      return (
        <>
          {humanSize(bytes)}{' '}
          <span className="text-gray-400">({value} bytes)</span>
        </>
      )
    }
  }

  return value
}

export function detectContentType(headers: { name: string; value: string }[]): string | null {
  const ct = headers.find(h => h.name.toLowerCase() === 'content-type')
  return ct ? contentTypeLabel(ct.value) : null
}
