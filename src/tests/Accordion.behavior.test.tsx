import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, DEFAULT_ITEMS, renderItems } from './helpers'

describe('Accordion - rendering', () => {
  it('renders one trigger per item', () => {
    render(<Accordion type='single'>{renderItems(DEFAULT_ITEMS)}</Accordion>)

    for (const item of DEFAULT_ITEMS) {
      expect(screen.getByRole('button', { name: item.trigger })).toBeInTheDocument()
    }
  })

  it('all items are collapsed by default', () => {
    render(<Accordion type='single'>{renderItems(DEFAULT_ITEMS)}</Accordion>)

    for (const item of DEFAULT_ITEMS) {
      expect(screen.queryByText(item.content)).not.toBeInTheDocument()
    }
  })
})

describe('Accordion - uncontrolled (single)', () => {
  it('expands an item when its trigger is clicked', async () => {
    const user = userEvent.setup()
    render(<Accordion type='single'>{renderItems(DEFAULT_ITEMS)}</Accordion>)

    await user.click(screen.getByRole('button', { name: 'Section A' }))

    expect(screen.getByText('Content A')).toBeInTheDocument()
  })

  it('only one item can be expanded at a time', async () => {
    const user = userEvent.setup()
    render(<Accordion type='single'>{renderItems(DEFAULT_ITEMS)}</Accordion>)

    await user.click(screen.getByRole('button', { name: 'Section A' }))
    await user.click(screen.getByRole('button', { name: 'Section B' }))

    expect(screen.queryByText('Content A')).not.toBeInTheDocument()
    expect(screen.getByText('Content B')).toBeInTheDocument()
  })

  it('collapsible=false: clicking the open trigger does NOT close it', async () => {
    const user = userEvent.setup()
    render(
      <Accordion type='single' defaultValue='a'>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )

    expect(screen.getByText('Content A')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Section A' }))

    expect(screen.getByText('Content A')).toBeInTheDocument()
  })

  it('collapsible=true: clicking the open trigger closes it', async () => {
    const user = userEvent.setup()
    render(
      <Accordion type='single' collapsible defaultValue='a'>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )

    expect(screen.getByText('Content A')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Section A' }))

    expect(screen.queryByText('Content A')).not.toBeInTheDocument()
  })

  it('respects defaultValue', () => {
    render(
      <Accordion type='single' defaultValue='b'>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )

    expect(screen.queryByText('Content A')).not.toBeInTheDocument()
    expect(screen.getByText('Content B')).toBeInTheDocument()
    expect(screen.queryByText('Content C')).not.toBeInTheDocument()
  })
})

describe('Accordion - uncontrolled (multiple)', () => {
  it('multiple items can be expanded simultaneously', async () => {
    const user = userEvent.setup()
    render(<Accordion type='multiple'>{renderItems(DEFAULT_ITEMS)}</Accordion>)

    await user.click(screen.getByRole('button', { name: 'Section A' }))
    await user.click(screen.getByRole('button', { name: 'Section C' }))

    expect(screen.getByText('Content A')).toBeInTheDocument()
    expect(screen.queryByText('Content B')).not.toBeInTheDocument()
    expect(screen.getByText('Content C')).toBeInTheDocument()
  })

  it('clicking an expanded item closes it (multiple is always collapsible)', async () => {
    const user = userEvent.setup()
    render(
      <Accordion type='multiple' defaultValue={['a', 'b']}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )

    expect(screen.getByText('Content A')).toBeInTheDocument()
    expect(screen.getByText('Content B')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Section A' }))

    expect(screen.queryByText('Content A')).not.toBeInTheDocument()
    expect(screen.getByText('Content B')).toBeInTheDocument()
  })

  it('respects defaultValue array', () => {
    render(
      <Accordion type='multiple' defaultValue={['a', 'c']}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )

    expect(screen.getByText('Content A')).toBeInTheDocument()
    expect(screen.queryByText('Content B')).not.toBeInTheDocument()
    expect(screen.getByText('Content C')).toBeInTheDocument()
  })
})

describe('Accordion - controlled', () => {
  it('renders according to the controlled value (single)', () => {
    render(
      <Accordion type='single' value='b' onValueChange={() => {}}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )

    expect(screen.queryByText('Content A')).not.toBeInTheDocument()
    expect(screen.getByText('Content B')).toBeInTheDocument()
  })

  it('does NOT change visible content when controlled and parent ignores onValueChange', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    render(
      <Accordion type='single' value='a' onValueChange={onValueChange}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )

    expect(screen.getByText('Content A')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Section B' }))

    expect(onValueChange).toHaveBeenCalledWith('b')
    expect(screen.getByText('Content A')).toBeInTheDocument()
    expect(screen.queryByText('Content B')).not.toBeInTheDocument()
  })

  it('calls onValueChange with new array when controlled (multiple)', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    render(
      <Accordion type='multiple' value={['a']} onValueChange={onValueChange}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )

    await user.click(screen.getByRole('button', { name: 'Section B' }))

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledWith(expect.arrayContaining(['a', 'b']))
    const arg = onValueChange.mock.calls[0]![0] as string[]
    expect(arg).toHaveLength(2)
  })

  it('calls onValueChange with null when collapsing the only open item (single + collapsible)', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    render(
      <Accordion type='single' collapsible value='a' onValueChange={onValueChange}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )

    await user.click(screen.getByRole('button', { name: 'Section A' }))

    expect(onValueChange).toHaveBeenCalledWith(null)
  })

  it('controlled (single): updating value prop changes visible content', () => {
    const { rerender } = render(
      <Accordion type='single' value='a' onValueChange={() => {}}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )
    expect(screen.getByText('Content A')).toBeInTheDocument()

    rerender(
      <Accordion type='single' value='b' onValueChange={() => {}}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )
    expect(screen.queryByText('Content A')).not.toBeInTheDocument()
    expect(screen.getByText('Content B')).toBeInTheDocument()
  })

  it('controlled (multiple): clicking an open item calls onValueChange to remove it', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Accordion type='multiple' value={['a', 'b']} onValueChange={onValueChange}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )

    await user.click(screen.getByRole('button', { name: 'Section A' }))

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange.mock.calls[0]![0]).toEqual(['b'])
  })

  it('controlled (single, value=null): renders nothing open and notifies on click', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Accordion type='single' value={null} onValueChange={onValueChange}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )
    expect(screen.queryByRole('region')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Section B' }))
    expect(onValueChange).toHaveBeenCalledWith('b')
  })

  it('single + collapsible=false: clicking the open item does not fire onValueChange', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Accordion type='single' defaultValue='a' onValueChange={onValueChange}>
        {renderItems(DEFAULT_ITEMS)}
      </Accordion>
    )
    await user.click(screen.getByRole('button', { name: 'Section A' }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('single mode treats values as exact, not substrings', async () => {
    const user = userEvent.setup()
    render(
      <Accordion type='single' collapsible defaultValue='abc'>
        <AccordionItem value='abc'>
          <AccordionTrigger>Long</AccordionTrigger>
          <AccordionContent>Content abc</AccordionContent>
        </AccordionItem>
        <AccordionItem value='bc'>
          <AccordionTrigger>Short</AccordionTrigger>
          <AccordionContent>Content bc</AccordionContent>
        </AccordionItem>
      </Accordion>
    )
    await user.click(screen.getByRole('button', { name: 'Short' }))
    expect(screen.queryByText('Content abc')).not.toBeInTheDocument()
    expect(screen.getByText('Content bc')).toBeInTheDocument()
  })
})

describe('Accordion - disabled items', () => {
  it('clicking a disabled trigger does not toggle the item', async () => {
    const user = userEvent.setup()
    const items = [...DEFAULT_ITEMS]
    items[1] = { ...items[1]!, disabled: true }

    render(<Accordion type='single'>{renderItems(items)}</Accordion>)

    await user.click(screen.getByRole('button', { name: 'Section B' }))

    expect(screen.queryByText('Content B')).not.toBeInTheDocument()
  })

  it('disabled item still respects defaultValue (can render expanded if requested)', () => {
    const items = [...DEFAULT_ITEMS]
    items[1] = { ...items[1]!, disabled: true }

    render(
      <Accordion type='single' defaultValue='b'>
        {renderItems(items)}
      </Accordion>
    )

    expect(screen.getByText('Content B')).toBeInTheDocument()
  })
})
