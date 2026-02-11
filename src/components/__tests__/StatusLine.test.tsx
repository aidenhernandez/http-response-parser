import { render, screen } from '@testing-library/react'
import StatusLine from '../StatusLine'

describe('StatusLine', () => {
  it('renders version, code, and text', () => {
    render(<StatusLine httpVersion="HTTP/1.1" statusCode={200} statusText="OK" />)

    expect(screen.getByText('HTTP/1.1 200 OK')).toBeInTheDocument()
  })

  it('applies green class for 2xx status', () => {
    const { container } = render(
      <StatusLine httpVersion="HTTP/1.1" statusCode={200} statusText="OK" />
    )

    const badge = container.querySelector('.bg-green-100')
    expect(badge).toBeTruthy()
  })

  it('applies amber class for 4xx status', () => {
    const { container } = render(
      <StatusLine httpVersion="HTTP/1.1" statusCode={404} statusText="Not Found" />
    )

    const badge = container.querySelector('.bg-amber-100')
    expect(badge).toBeTruthy()
  })

  it('applies red class for 5xx status', () => {
    const { container } = render(
      <StatusLine httpVersion="HTTP/1.1" statusCode={500} statusText="Internal Server Error" />
    )

    const badge = container.querySelector('.bg-red-100')
    expect(badge).toBeTruthy()
  })
})
