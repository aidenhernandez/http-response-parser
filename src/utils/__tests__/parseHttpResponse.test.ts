import { parseHttpResponse } from '../parseHttpResponse'

describe('parseHttpResponse', () => {
  it('parses a valid HTTP/1.1 200 response with headers and body', () => {
    const raw = [
      'HTTP/1.1 200 OK',
      'Content-Type: application/json',
      'Content-Length: 27',
      '',
      '{"message": "Hello World!"}',
    ].join('\r\n')

    const result = parseHttpResponse(raw)

    expect(result.statusLine).toEqual({
      httpVersion: 'HTTP/1.1',
      statusCode: 200,
      statusText: 'OK',
    })
    expect(result.headers).toEqual([
      { name: 'Content-Type', value: 'application/json' },
      { name: 'Content-Length', value: '27' },
    ])
    expect(result.body).toBe('{"message": "Hello World!"}')
    expect(result.missingBodySeparator).toBe(false)
    expect(result.missingBody).toBe(false)
  })

  it('handles \\n line endings', () => {
    const raw = 'HTTP/1.1 200 OK\nContent-Type: text/plain\n\nhello'
    const result = parseHttpResponse(raw)

    expect(result.statusLine.statusCode).toBe(200)
    expect(result.headers).toHaveLength(1)
    expect(result.body).toBe('hello')
  })

  it('handles \\r\\n line endings', () => {
    const raw = 'HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\n\r\nhello'
    const result = parseHttpResponse(raw)

    expect(result.statusLine.statusCode).toBe(200)
    expect(result.body).toBe('hello')
  })

  it('throws on invalid status line', () => {
    expect(() => parseHttpResponse('INVALID LINE')).toThrow(
      'Invalid HTTP response: could not parse status line'
    )
  })

  it('sets missingBodySeparator when body exists but no blank line separates it', () => {
    const raw = [
      'HTTP/1.1 200 OK',
      'Content-Type: application/json',
      '{"data": true}',
    ].join('\n')

    const result = parseHttpResponse(raw)

    expect(result.missingBodySeparator).toBe(true)
    expect(result.body).toBe('{"data": true}')
  })

  it('does not set missingBodySeparator when blank line is present', () => {
    const raw = [
      'HTTP/1.1 200 OK',
      'Content-Type: application/json',
      '',
      '{"data": true}',
    ].join('\n')

    const result = parseHttpResponse(raw)

    expect(result.missingBodySeparator).toBe(false)
  })

  it('sets missingBody when headers indicate body but none found', () => {
    const raw = [
      'HTTP/1.1 200 OK',
      'Content-Type: application/json',
      'Content-Length: 27',
    ].join('\n')

    const result = parseHttpResponse(raw)

    expect(result.missingBody).toBe(true)
    expect(result.body).toBe('')
  })

  it('does not set missingBody when body is present', () => {
    const raw = [
      'HTTP/1.1 200 OK',
      'Content-Type: application/json',
      'Content-Length: 27',
      '',
      '{"message": "Hello World!"}',
    ].join('\n')

    const result = parseHttpResponse(raw)

    expect(result.missingBody).toBe(false)
  })

  it('handles headers-only response', () => {
    const raw = [
      'HTTP/1.1 304 Not Modified',
      'ETag: "abc123"',
    ].join('\n')

    const result = parseHttpResponse(raw)

    expect(result.statusLine.statusCode).toBe(304)
    expect(result.headers).toEqual([{ name: 'ETag', value: '"abc123"' }])
    expect(result.body).toBe('')
    expect(result.missingBody).toBe(false)
    expect(result.missingBodySeparator).toBe(false)
  })
})
