import { render, screen } from '@testing-library/react'
import ResponseBody from '../ResponseBody'

describe('ResponseBody', () => {
  it('renders body in a pre element', () => {
    const headers = [{ name: 'Content-Type', value: 'application/json' }]

    render(<ResponseBody body='{"key": "value"}' headers={headers} />)

    const pre = screen.getByText('{"key": "value"}')
    expect(pre.tagName).toBe('PRE')
  })

  it('shows body size', () => {
    const body = 'hello world'
    const headers: { name: string; value: string }[] = []

    render(<ResponseBody body={body} headers={headers} />)

    expect(screen.getByText(/11 B/)).toBeInTheDocument()
  })

  it('shows content type label when Content-Type header is present', () => {
    const headers = [{ name: 'Content-Type', value: 'application/json' }]

    render(<ResponseBody body='{}' headers={headers} />)

    expect(screen.getByText(/JSON/)).toBeInTheDocument()
  })
})
