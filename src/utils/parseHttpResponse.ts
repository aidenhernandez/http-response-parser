export interface ParsedHttpResponse {
  statusLine: {
    httpVersion: string
    statusCode: number
    statusText: string
  }
  headers: { name: string; value: string }[]
  body: string
  missingBodySeparator: boolean
  missingBody: boolean
}

// A header line looks like "Name: Value" — the name portion has no whitespace.
function isValidHeaderName(line: string): boolean {
  const colonIndex = line.indexOf(':')
  if (colonIndex <= 0) return false
  const name = line.slice(0, colonIndex)
  return /^[A-Za-z0-9-]+$/.test(name)
}

export function parseHttpResponse(raw: string): ParsedHttpResponse {
  const lines = raw.split(/\r?\n/)

  // Parse status line: "HTTP/1.1 200 OK"
  const statusMatch = lines[0].match(/^(HTTP\/\d+(?:\.\d+)?)\s+(\d{3})\s+(.*)$/)
  if (!statusMatch) {
    throw new Error('Invalid HTTP response: could not parse status line')
  }

  const statusLine = {
    httpVersion: statusMatch[1],
    statusCode: parseInt(statusMatch[2], 10),
    statusText: statusMatch[3],
  }

  // Two-pass approach:
  // Pass 1 — Identify where headers end. Scan from line 1, collecting every
  //          line that looks like a header (skipping blank lines among them).
  //          The first non-blank line that does NOT look like a header marks
  //          the boundary — everything from that line onward is body content.
  const headers: { name: string; value: string }[] = []
  let bodyLineIndex = -1 // first line of body content (may or may not have a blank line before it)

  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '') continue // skip blank lines while scanning headers
    if (isValidHeaderName(lines[i])) {
      const colonIndex = lines[i].indexOf(':')
      headers.push({
        name: lines[i].slice(0, colonIndex).trim(),
        value: lines[i].slice(colonIndex + 1).trim(),
      })
    } else {
      // First non-header, non-blank line — this is where body starts.
      bodyLineIndex = i
      break
    }
  }

  // Pass 2 — Check if there was a proper blank-line separator immediately
  //          before the body. In a valid HTTP response the blank line sits
  //          right between the last header and the body.
  let foundSeparator = false
  if (bodyLineIndex > 0) {
    // Walk backward from bodyLineIndex to see if there is at least one blank line.
    for (let j = bodyLineIndex - 1; j >= 1; j--) {
      if (lines[j].trim() === '') {
        foundSeparator = true
        break
      }
      // If we hit a non-blank line (a header) before finding a blank line, stop.
      break
    }
  }

  const body = bodyLineIndex >= 0 ? lines.slice(bodyLineIndex).join('\n') : ''

  // Flag when body content exists but no blank-line separator was found before it.
  // An empty body is valid even with Content-Type/Content-Length headers (e.g. truncated
  // paste or headers-only response), so only warn when there is actual body text.
  const missingBodySeparator = body !== '' && !foundSeparator

  // Flag when headers indicate body data should be present but none was found.
  const hasContentLength = headers.some(h =>
    h.name.toLowerCase() === 'content-length' && parseInt(h.value, 10) > 0
  )
  const hasContentType = headers.some(h => h.name.toLowerCase() === 'content-type')
  const missingBody = body === '' && hasContentLength && hasContentType

  return { statusLine, headers, body, missingBodySeparator, missingBody }
}
