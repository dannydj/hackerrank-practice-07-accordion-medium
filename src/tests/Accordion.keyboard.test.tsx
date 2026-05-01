import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion, DEFAULT_ITEMS, renderItems } from './helpers';

describe('Accordion - keyboard navigation', () => {
  it('ArrowDown moves focus to the next trigger', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    const triggerA = screen.getByRole('button', { name: 'Section A' });
    triggerA.focus();
    expect(triggerA).toHaveFocus();

    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('button', { name: 'Section B' })).toHaveFocus();
  });

  it('ArrowUp moves focus to the previous trigger', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    const triggerB = screen.getByRole('button', { name: 'Section B' });
    triggerB.focus();

    await user.keyboard('{ArrowUp}');

    expect(screen.getByRole('button', { name: 'Section A' })).toHaveFocus();
  });

  it('ArrowDown wraps from the last trigger to the first', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    screen.getByRole('button', { name: 'Section C' }).focus();

    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('button', { name: 'Section A' })).toHaveFocus();
  });

  it('ArrowUp wraps from the first trigger to the last', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    screen.getByRole('button', { name: 'Section A' }).focus();

    await user.keyboard('{ArrowUp}');

    expect(screen.getByRole('button', { name: 'Section C' })).toHaveFocus();
  });

  it('Home moves focus to the first trigger', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    screen.getByRole('button', { name: 'Section C' }).focus();

    await user.keyboard('{Home}');

    expect(screen.getByRole('button', { name: 'Section A' })).toHaveFocus();
  });

  it('End moves focus to the last trigger', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    screen.getByRole('button', { name: 'Section A' }).focus();

    await user.keyboard('{End}');

    expect(screen.getByRole('button', { name: 'Section C' })).toHaveFocus();
  });

  it('skips disabled triggers when navigating with ArrowDown', async () => {
    const user = userEvent.setup();
    const items = [...DEFAULT_ITEMS];
    items[1] = { ...items[1]!, disabled: true };

    render(<Accordion type="single">{renderItems(items)}</Accordion>);

    screen.getByRole('button', { name: 'Section A' }).focus();

    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('button', { name: 'Section C' })).toHaveFocus();
  });

  it('Enter toggles the focused item', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    screen.getByRole('button', { name: 'Section A' }).focus();

    await user.keyboard('{Enter}');

    expect(screen.getByText('Content A')).toBeInTheDocument();
  });

  it('Space toggles the focused item', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    screen.getByRole('button', { name: 'Section B' }).focus();

    await user.keyboard(' ');

    expect(screen.getByText('Content B')).toBeInTheDocument();
  });
});
