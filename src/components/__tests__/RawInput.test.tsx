import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import RawInput from '../RawInput'

describe('RawInput', () => {
  it('renders textarea with placeholder', () => {
    render(
      <RawInput value="" onChange={jest.fn()} onParse={jest.fn()} placeholder="Paste here..." />
    )

    expect(screen.getByPlaceholderText('Paste here...')).toBeInTheDocument()
  })

  it('calls onChange when typing', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()

    render(
      <RawInput value="" onChange={onChange} onParse={jest.fn()} placeholder="Paste here..." />
    )

    await user.type(screen.getByPlaceholderText('Paste here...'), 'H')

    expect(onChange).toHaveBeenCalledWith('H')
  })

  it('calls onParse when parse button is clicked', async () => {
    const user = userEvent.setup()
    const onParse = jest.fn()

    render(
      <RawInput value="test" onChange={jest.fn()} onParse={onParse} placeholder="Paste here..." />
    )

    await user.click(screen.getByRole('button', { name: 'Parse' }))

    expect(onParse).toHaveBeenCalledTimes(1)
  })
})
