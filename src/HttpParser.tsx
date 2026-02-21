import { useState } from 'react'
import { parseHttpResponse, type ParsedHttpResponse } from './utils/parseHttpResponse'
import RawInput from './components/RawInput'
import WarningBanner from './components/WarningBanner'
import StatusLine from './components/StatusLine'
import HeaderList from './components/HeaderList'
import ResponseBody from './components/ResponseBody'
import { FetchUrl } from './components/FetchUrl'

const PLACEHOLDER = `HTTP/1.1 200 OK\r\nContent-Type: application/json; charset=utf-8\r\nContent-Length: 27\r\nDate: Mon, 09 Feb 2026 12:00:00 GMT\r\n\r\n{"message": "Hello World!"}`

export default function HttpParser() {
  const [raw, setRaw] = useState('')
  const [parsed, setParsed] = useState<ParsedHttpResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  function handleParse() {
    setError(null)
    setParsed(null)
    const input = raw.trim()
    if (!input) {
      setError('Please paste an HTTP response.')
      return
    }
    try {
      const result = parseHttpResponse(input)
      setParsed(result)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to parse HTTP response.')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">HTTP Response Parser</h1>
        
        <FetchUrl setRaw={setRaw} />
        <RawInput
          value={raw}
          onChange={setRaw}
          onParse={handleParse}
          placeholder={PLACEHOLDER}
        />

        {error && (
          <WarningBanner variant="error" title={error}>
            <></>
          </WarningBanner>
        )}

        {parsed?.missingBodySeparator && (
          <WarningBanner variant="warning" title="Missing blank line separator">
            A valid HTTP response requires exactly one blank line between the last header and the body.
            Add an empty line directly after <strong>{parsed.headers.length > 0 ? `"${parsed.headers[parsed.headers.length - 1].name}: ..."` : 'the last header'}</strong> and before the body content, then parse again.
          </WarningBanner>
        )}

        {parsed?.missingBody && (
          <WarningBanner variant="warning" title="Body data expected but not found">
            The headers indicate a response body should be present
            (<strong>Content-Length</strong> is greater than 0 and <strong>Content-Type</strong> is set),
            but no body data was found. You may have forgotten to include the body when pasting the response.
          </WarningBanner>
        )}

        {parsed && (
          <div className="space-y-6">
            <StatusLine
              httpVersion={parsed.statusLine.httpVersion}
              statusCode={parsed.statusLine.statusCode}
              statusText={parsed.statusLine.statusText}
            />
            <HeaderList headers={parsed.headers} />
            {(parsed.body && !parsed?.missingBodySeparator) && (
              <ResponseBody body={parsed.body} headers={parsed.headers} />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
