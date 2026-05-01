import { createContext, useContext } from 'react'

/**
 * Shared state for the whole Accordion.
 *
 * Children (AccordionItem, AccordionTrigger, AccordionContent) read this
 * context to know which items are expanded, whether they're disabled, etc.
 */
export type AccordionContextValue = {
  // TODO: design the shape of this context.
  //
  // Hints:
  //  - You need to know which items are currently expanded.
  //  - You need a way to toggle a given item by `value`.
  //  - You need to know whether the accordion is in 'single' or 'multiple' mode.
  //  - You need to register triggers so keyboard navigation can move focus
  //    between them (ArrowUp/ArrowDown/Home/End).
  //
  // The exact API is up to you — the tests only care about behavior.
  toggle: (value: string) => void
  triggersMap: Map<string, HTMLButtonElement>
  registerTrigger: ({ value, element }: { value: string; element: HTMLButtonElement }) => void
  unregisterTrigger: (value: string) => void
  __placeholder?: never
  expandedValues?: string | string[] | null
  collapsible?: boolean
}

export const AccordionContext = createContext<AccordionContextValue | null>(null)

export function useAccordionContext(): AccordionContextValue {
  const ctx = useContext(AccordionContext)
  if (!ctx) {
    throw new Error('Accordion subcomponents must be rendered inside <Accordion>')
  }
  return ctx
}

/**
 * Per-item context. Lets the trigger and content know which item they belong
 * to and whether it is currently expanded / disabled.
 */
export type AccordionItemContextValue = {
  // TODO: design this context.
  //
  // Hints:
  //  - The trigger and content both need a stable `id` to wire up
  //    aria-controls / aria-labelledby.
  //  - The trigger needs to know whether the item is expanded and disabled.
  isExpanded: boolean
  contentId: string
  triggerId: string
  value: string
  disabled?: boolean
  __placeholder?: never
}

export const AccordionItemContext = createContext<AccordionItemContextValue | null>(null)

export function useAccordionItemContext(): AccordionItemContextValue {
  const ctx = useContext(AccordionItemContext)
  if (!ctx) {
    throw new Error('AccordionTrigger and AccordionContent must be rendered inside <AccordionItem>')
  }
  return ctx
}
