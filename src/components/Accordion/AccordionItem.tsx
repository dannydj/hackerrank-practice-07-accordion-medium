import { useId } from 'react'
import { AccordionItemContext, useAccordionContext } from './AccordionContext'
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
  // TODO: read root context, derive `expanded` from `value`.
  // TODO: generate stable trigger/content ids (useId).
  // TODO: provide AccordionItemContext to children.
  const { expandedValues } = useAccordionContext()
  const contentId = useId()
  const triggerId = useId()
  const itemContextValue = { isExpanded: expandedValues?.includes(props.value) ?? false, contentId, triggerId, disabled: props.disabled, value: props.value }

  return (
    <AccordionItemContext.Provider value={itemContextValue}>
      <div className={props.className} data-accordion-item={props.value}>
        {props.children}
      </div>
    </AccordionItemContext.Provider>
  )
}
