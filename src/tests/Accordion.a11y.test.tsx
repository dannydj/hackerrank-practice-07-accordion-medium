import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion, DEFAULT_ITEMS, renderItems } from './helpers';

describe('Accordion - accessibility', () => {
  it('every trigger is a real <button>', () => {
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    for (const item of DEFAULT_ITEMS) {
      const trigger = screen.getByRole('button', { name: item.trigger });
      expect(trigger.tagName).toBe('BUTTON');
    }
  });

  it('aria-expanded reflects the open state', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    const triggerA = screen.getByRole('button', { name: 'Section A' });
    expect(triggerA).toHaveAttribute('aria-expanded', 'false');

    await user.click(triggerA);

    expect(triggerA).toHaveAttribute('aria-expanded', 'true');
  });

  it('aria-controls on the trigger matches the id of the content region', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    const triggerA = screen.getByRole('button', { name: 'Section A' });
    await user.click(triggerA);

    const controlsId = triggerA.getAttribute('aria-controls');
    expect(controlsId).toBeTruthy();

    const region = screen.getByRole('region', { name: 'Section A' });
    expect(region.id).toBe(controlsId);
  });

  it('content uses role="region" with aria-labelledby pointing to its trigger', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    const triggerB = screen.getByRole('button', { name: 'Section B' });
    await user.click(triggerB);

    const region = screen.getByRole('region', { name: 'Section B' });
    expect(region).toBeInTheDocument();
    expect(region.getAttribute('aria-labelledby')).toBe(triggerB.id);
    expect(triggerB.id).toBeTruthy();
  });

  it('disabled triggers expose aria-disabled="true"', () => {
    const items = [...DEFAULT_ITEMS];
    items[1] = { ...items[1]!, disabled: true };

    render(<Accordion type="single">{renderItems(items)}</Accordion>);

    const triggerB = screen.getByRole('button', { name: 'Section B' });
    expect(triggerB).toHaveAttribute('aria-disabled', 'true');
  });

  it('collapsed content is not present in the accessibility tree', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single">{renderItems(DEFAULT_ITEMS)}</Accordion>,
    );

    expect(
      screen.queryByRole('region', { name: 'Section A' }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Section A' }));
    expect(
      screen.getByRole('region', { name: 'Section A' }),
    ).toBeInTheDocument();
  });
});
