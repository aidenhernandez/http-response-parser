import { render, screen } from '@testing-library/react'
import WarningBanner from '../WarningBanner'

describe('WarningBanner', () => {
  it('renders title and children', () => {
    render(
      <WarningBanner variant="warning" title="Test Title">
        Test content
      </WarningBanner>
    )

    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies amber styles for warning variant', () => {
    const { container } = render(
      <WarningBanner variant="warning" title="Warning">
        content
      </WarningBanner>
    )

    const banner = container.firstElementChild as HTMLElement
    expect(banner.className).toContain('bg-amber-50')
    expect(banner.className).toContain('border-amber-200')
    expect(banner.className).toContain('text-amber-800')
  })

  it('applies red styles for error variant', () => {
    const { container } = render(
      <WarningBanner variant="error" title="Error">
        content
      </WarningBanner>
    )

    const banner = container.firstElementChild as HTMLElement
    expect(banner.className).toContain('bg-red-50')
    expect(banner.className).toContain('border-red-200')
    expect(banner.className).toContain('text-red-700')
  })
})
