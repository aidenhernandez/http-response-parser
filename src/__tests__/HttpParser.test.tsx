import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HttpParser from '../HttpParser'
import * as parser from '../utils/parseHttpResponse'

describe('HttpParser', () => {
  it('renders heading, textarea, and parse button', () => {
    render(<HttpParser />)

    expect(screen.getByText('HTTP Response Parser')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Parse' })).toBeInTheDocument()
  })

  it('shows error on empty input', async () => {
    const user = userEvent.setup()
    render(<HttpParser />)

    await user.click(screen.getByRole('button', { name: 'Parse' }))

    expect(screen.getAllByText('Please paste an HTTP response.')).toHaveLength(1)
  })

  it('parses a full HTTP response and renders status, headers, body', async () => {
    const user = userEvent.setup()
    render(<HttpParser />)

    const raw = [
      'HTTP/1.1 200 OK',
      'Content-Type: application/json',
      '',
      '{"ok": true}',
    ].join('\r\n')

    await user.click(screen.getByRole('textbox'))
    await user.paste(raw)
    await user.click(screen.getByRole('button', { name: 'Parse' }))

    expect(screen.getByText('HTTP/1.1 200 OK')).toBeInTheDocument()
    expect(screen.getByText('Content-Type:')).toBeInTheDocument()
    expect(screen.getByText('{"ok": true}')).toBeInTheDocument()
  })

  it('shows warning banner for missing body separator', async () => {
    const user = userEvent.setup()
    render(<HttpParser />)

    const raw = [
      'HTTP/1.1 200 OK',
      'Content-Type: application/json',
      '{"ok": true}',
    ].join('\n')

    await user.click(screen.getByRole('textbox'))
    await user.paste(raw)
    await user.click(screen.getByRole('button', { name: 'Parse' }))

    expect(screen.getByText('Missing blank line separator')).toBeInTheDocument()
  })

  it('shows fallback error message when parse throws a non-Error', async () => {
    jest.spyOn(parser, 'parseHttpResponse').mockImplementation(() => {
      throw 'unexpected'
    })

    const user = userEvent.setup()
    render(<HttpParser />)

    await user.click(screen.getByRole('textbox'))
    await user.paste('HTTP/1.1 200 OK\r\n\r\n')
    await user.click(screen.getByRole('button', { name: 'Parse' }))

    expect(screen.getByText('Failed to parse HTTP response.')).toBeInTheDocument()

    jest.restoreAllMocks()
  })

  it('shows error message from Error instance', async () => {
    jest.spyOn(parser, 'parseHttpResponse').mockImplementation(() => {
      throw new Error('custom msg')
    })

    const user = userEvent.setup()
    render(<HttpParser />)

    await user.click(screen.getByRole('textbox'))
    await user.paste('HTTP/1.1 200 OK\r\n\r\n')
    await user.click(screen.getByRole('button', { name: 'Parse' }))

    expect(screen.getByText('custom msg')).toBeInTheDocument()

    jest.restoreAllMocks()
  })

  it('shows fallback text in separator warning when headers are empty', async () => {
    jest.spyOn(parser, 'parseHttpResponse').mockReturnValue({
      statusLine: { httpVersion: 'HTTP/1.1', statusCode: 200, statusText: 'OK' },
      headers: [],
      body: 'data',
      missingBodySeparator: true,
      missingBody: false,
    })

    const user = userEvent.setup()
    render(<HttpParser />)

    await user.click(screen.getByRole('textbox'))
    await user.paste('HTTP/1.1 200 OK\r\n\r\n')
    await user.click(screen.getByRole('button', { name: 'Parse' }))

    expect(screen.getByText('the last header')).toBeInTheDocument()

    jest.restoreAllMocks()
  })

  it('shows warning banner for missing body', async () => {
    const user = userEvent.setup()
    render(<HttpParser />)

    const raw = [
      'HTTP/1.1 200 OK',
      'Content-Type: application/json',
      'Content-Length: 27',
    ].join('\n')

    await user.click(screen.getByRole('textbox'))
    await user.paste(raw)
    await user.click(screen.getByRole('button', { name: 'Parse' }))

    expect(screen.getByText('Body data expected but not found')).toBeInTheDocument()
  })
})
