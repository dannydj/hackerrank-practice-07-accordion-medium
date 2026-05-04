import { useId, useMemo } from 'react'
import { AccordionItemContext, type AccordionItemContextValue, useAccordionContext } from './AccordionContext'
import type { AccordionItemProps } from './types'

/**
 * AccordionItem groups a Trigger and its Content.
 *
 * Responsibilities:
 *  - Read the root context to know whether this item is currently expanded.
 *  - Provide AccordionItemContext to its children so the trigger and content
 *    can wire up matching ids (aria-controls / aria-labelledby).
 *  - Pass through `disabled`.
 */
export function AccordionItem(props: AccordionItemProps) {
  const { expandedSet } = useAccordionContext()
  const contentId = useId()
  const triggerId = useId()
  const isExpanded = expandedSet.has(props.value)
  const itemContextValue: AccordionItemContextValue = useMemo(() => ({ isExpanded, contentId, triggerId, disabled: props.disabled, value: props.value }), [isExpanded, contentId, triggerId, props.disabled, props.value])

  return (
    <AccordionItemContext.Provider value={itemContextValue}>
      <div className={props.className} data-accordion-item={props.value}>
        {props.children}
      </div>
    </AccordionItemContext.Provider>
  )
}
