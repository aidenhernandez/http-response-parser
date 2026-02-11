import { humanSize, detectContentType } from '../utils/formatters'

interface ResponseBodyProps {
  body: string
  headers: { name: string; value: string }[]
}

export default function ResponseBody({ body, headers }: ResponseBodyProps) {
  const detectedType = detectContentType(headers)

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
        Body
        <span className="text-gray-400 font-normal ml-2">
          {humanSize(body.length)}
          {detectedType && ` — ${detectedType}`}
        </span>
      </h2>
      <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm font-mono whitespace-pre-wrap break-all">
        {body}
      </pre>
    </div>
  )
}
