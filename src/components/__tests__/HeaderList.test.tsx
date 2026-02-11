import { render, screen } from '@testing-library/react'
import HeaderList from '../HeaderList'

describe('HeaderList', () => {
  it('renders header names and values', () => {
    const headers = [
      { name: 'ETag', value: '"abc123"' },
      { name: 'Cache-Control', value: 'no-cache' },
    ]

    render(<HeaderList headers={headers} />)

    expect(screen.getByText('ETag:')).toBeInTheDocument()
    expect(screen.getByText('Cache-Control:')).toBeInTheDocument()
    expect(screen.getByText('"abc123"')).toBeInTheDocument()
    expect(screen.getByText('no-cache')).toBeInTheDocument()
  })

  it('renders header count', () => {
    const headers = [
      { name: 'X-One', value: '1' },
      { name: 'X-Two', value: '2' },
      { name: 'X-Three', value: '3' },
    ]

    render(<HeaderList headers={headers} />)

    expect(screen.getByText('(3)')).toBeInTheDocument()
  })
})
