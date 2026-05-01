import { useAccordionItemContext } from './AccordionContext'
import type { AccordionContentProps } from './types'

/**
 * AccordionContent is the panel that is shown/hidden by the trigger.
 *
 * Required behavior:
 *  - Must use role="region".
 *  - Must have aria-labelledby pointing to its trigger's id.
 *  - Must have an id matching the trigger's aria-controls.
 *  - When collapsed, must NOT render its children into the accessibility tree
 *    (return null OR set hidden so screen readers and tests cannot find it).
 *    The tests use queryByText to assert collapsed content is absent.
 */
export function AccordionContent(props: AccordionContentProps) {
  // TODO: read item context, return null when not expanded.
  // TODO: render with role="region", id, aria-labelledby.
  const { isExpanded, contentId, triggerId } = useAccordionItemContext()

  if (!isExpanded) {
    return null
  }

  return (
    <div className={props.className} id={contentId} role='region' aria-labelledby={triggerId}>
      {props.children}
    </div>
  )
}
