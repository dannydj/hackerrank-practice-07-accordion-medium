import { useEffect, useRef } from 'react'
import { useAccordionContext, useAccordionItemContext } from './AccordionContext'
import type { AccordionTriggerProps } from './types'

/**
 * AccordionTrigger is the clickable header that toggles the item.
 *
 * Required behavior:
 *  - Must be a real <button> so it is keyboard-focusable.
 *  - Must have aria-expanded matching the open state.
 *  - Must have aria-controls pointing to the content's id.
 *  - Must have an id matching the content's aria-labelledby.
 *  - When the item is disabled: aria-disabled="true" and clicks must NOT toggle.
 *  - Click toggles the item via the root accordion logic.
 *  - Keyboard handlers (handled at the root or here): ArrowDown/ArrowUp move
 *    focus to the next/previous (non-disabled) trigger, Home/End jump to the
 *    first/last (non-disabled) trigger. Navigation must wrap.
 */
export function AccordionTrigger(props: AccordionTriggerProps) {
  const { toggle, registerTrigger, unregisterTrigger } = useAccordionContext()
  const { value, disabled, isExpanded, contentId, triggerId } = useAccordionItemContext()
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!buttonRef.current) {
      return
    }

    registerTrigger(value, buttonRef.current, disabled ?? false)

    return () => {
      unregisterTrigger(value)
    }
  }, [value, disabled, registerTrigger, unregisterTrigger])

  const onTriggerClicked = () => {
    if (disabled) {
      return
    }
    toggle(value)
  }

  return (
    <button type='button' className={props.className} aria-disabled={disabled || undefined} id={triggerId} aria-controls={contentId} aria-expanded={isExpanded} onClick={onTriggerClicked} ref={buttonRef}>
      {props.children}
    </button>
  )
}
