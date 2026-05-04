import { createContext, useContext } from 'react'

/**
 * Shared state for the whole Accordion.
 *
 * Children (AccordionItem, AccordionTrigger, AccordionContent) read this
 * context to know which items are expanded, whether they're disabled, etc.
 */
export type AccordionContextValue = {
  //
  // The exact API is up to you — the tests only care about behavior.
  toggle: (value: string) => void
  expandedSet: Set<string>
  registerTrigger: (value: string, element: HTMLButtonElement, disabled: boolean) => void
  unregisterTrigger: (value: string) => void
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
  isExpanded: boolean
  contentId: string
  triggerId: string
  value: string
  disabled?: boolean
}

export const AccordionItemContext = createContext<AccordionItemContextValue | null>(null)

export function useAccordionItemContext(): AccordionItemContextValue {
  const ctx = useContext(AccordionItemContext)
  if (!ctx) {
    throw new Error('AccordionTrigger and AccordionContent must be rendered inside <AccordionItem>')
  }
  return ctx
}
