import { render } from '@testing-library/react'
import {
  statusColor,
  humanSize,
  contentTypeLabel,
  detectContentType,
  formatHeaderValue,
} from '../formatters'

describe('statusColor', () => {
  it('returns gray for 1xx', () => {
    expect(statusColor(100)).toBe('text-gray-600 bg-gray-100')
  })

  it('returns green for 2xx', () => {
    expect(statusColor(200)).toBe('text-green-700 bg-green-100')
    expect(statusColor(299)).toBe('text-green-700 bg-green-100')
  })

  it('returns blue for 3xx', () => {
    expect(statusColor(301)).toBe('text-blue-700 bg-blue-100')
  })

  it('returns amber for 4xx', () => {
    expect(statusColor(404)).toBe('text-amber-700 bg-amber-100')
  })

  it('returns red for 5xx', () => {
    expect(statusColor(500)).toBe('text-red-700 bg-red-100')
    expect(statusColor(503)).toBe('text-red-700 bg-red-100')
  })
})

describe('humanSize', () => {
  it('formats bytes', () => {
    expect(humanSize(512)).toBe('512 B')
  })

  it('formats kilobytes', () => {
    expect(humanSize(2048)).toBe('2.00 KB')
  })

  it('formats megabytes', () => {
    expect(humanSize(1048576)).toBe('1.00 MB')
  })

  it('formats gigabytes', () => {
    expect(humanSize(1073741824)).toBe('1.00 GB')
  })
})

describe('contentTypeLabel', () => {
  it('returns label for known MIME types', () => {
    expect(contentTypeLabel('application/json')).toBe('JSON')
    expect(contentTypeLabel('text/html')).toBe('HTML')
    expect(contentTypeLabel('text/plain')).toBe('Plain Text')
  })

  it('strips parameters before matching', () => {
    expect(contentTypeLabel('application/json; charset=utf-8')).toBe('JSON')
  })

  it('returns the MIME type for unknown types', () => {
    expect(contentTypeLabel('application/octet-stream')).toBe('application/octet-stream')
  })
})

describe('detectContentType', () => {
  it('returns label when Content-Type header exists', () => {
    const headers = [{ name: 'Content-Type', value: 'application/json' }]
    expect(detectContentType(headers)).toBe('JSON')
  })

  it('returns null when no Content-Type header', () => {
    const headers = [{ name: 'ETag', value: '"abc"' }]
    expect(detectContentType(headers)).toBeNull()
  })
})

describe('formatHeaderValue', () => {
  it('formats Date header with localized string', () => {
    const { container } = render(<>{formatHeaderValue('Date', 'Mon, 09 Feb 2026 12:00:00 GMT')}</>)
    expect(container.textContent).toContain('Mon, 09 Feb 2026 12:00:00 GMT')
    // Should also contain the localized date
    expect(container.querySelector('.text-gray-400')).toBeTruthy()
  })

  it('formats Content-Type header with label', () => {
    const { container } = render(<>{formatHeaderValue('Content-Type', 'application/json')}</>)
    expect(container.textContent).toContain('JSON')
    expect(container.textContent).toContain('application/json')
  })

  it('formats Content-Length header with human size', () => {
    const { container } = render(<>{formatHeaderValue('Content-Length', '2048')}</>)
    expect(container.textContent).toContain('2.00 KB')
    expect(container.textContent).toContain('2048 bytes')
  })

  it('returns raw value for invalid Date header', () => {
    const result = formatHeaderValue('Date', 'not-a-date')
    expect(result).toBe('not-a-date')
  })

  it('returns raw value for non-numeric Content-Length', () => {
    const result = formatHeaderValue('Content-Length', 'abc')
    expect(result).toBe('abc')
  })

  it('returns plain value for other headers', () => {
    const result = formatHeaderValue('ETag', '"abc123"')
    expect(result).toBe('"abc123"')
  })
})
