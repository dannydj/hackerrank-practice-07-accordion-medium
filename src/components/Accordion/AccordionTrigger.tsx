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
  // TODO: read item context for id / expanded / disabled.
  // TODO: read root context for the toggle function and trigger registration.
  // TODO: implement the keyboard handler for ArrowUp/ArrowDown/Home/End.
  const { toggle, triggersMap, registerTrigger, unregisterTrigger } = useAccordionContext()
  const { value, disabled, isExpanded, contentId, triggerId } = useAccordionItemContext()
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!buttonRef.current) {
      return
    }

    registerTrigger({ value, element: buttonRef.current })

    return () => {
      unregisterTrigger(value)
    }
  }, [])

  const getKeysAndCurrentIndex = () => {
    const keys = Array.from(triggersMap.keys())
    return { keys, currentIndex: keys.indexOf(value) }
  }

  const getIndex = ({ index, isDownKey }: { index: number; isDownKey: boolean }) => {
    const disabledIndex = Array.from(triggersMap.values())
      .map(element => element.ariaDisabled)
      .findIndex(element => element)
    let availableIndex = isDownKey ? index + 1 : index - 1
    if (disabledIndex === availableIndex) {
      availableIndex = isDownKey ? index + 2 : index - 2
    }
    return availableIndex
  }

  const onArrowDownPressed = () => {
    const { keys, currentIndex } = getKeysAndCurrentIndex()
    let nextIndex = getIndex({ index: currentIndex, isDownKey: true })
    if (nextIndex >= keys.length) {
      nextIndex = 0
    }
    const nextValue = keys[nextIndex]
    const nextElement = triggersMap.get(nextValue)
    nextElement?.focus()
  }

  const onArrowUpPressed = () => {
    const { keys, currentIndex } = getKeysAndCurrentIndex()
    let previousIndex = getIndex({ index: currentIndex, isDownKey: false })
    if (previousIndex < 0) {
      previousIndex = keys.length - 1
    }
    const previousValue = keys[previousIndex]
    const previousElement = triggersMap.get(previousValue)
    previousElement?.focus()
  }

  const onHomePressed = () => {
    const { keys } = getKeysAndCurrentIndex()
    const homeValue = keys[0]
    const homeElement = triggersMap.get(homeValue)
    homeElement?.focus()
  }

  const onEndPressed = () => {
    const { keys } = getKeysAndCurrentIndex()
    const endValue = keys[keys.length - 1]
    const endElement = triggersMap.get(endValue)
    endElement?.focus()
  }

  const onToggleKeyPressed = () => {
    toggle(value)
  }

  const KEY_EVENTS: { [key: string]: () => void } = {
    ArrowDown: () => onArrowDownPressed(),
    ArrowUp: () => onArrowUpPressed(),
    Home: () => onHomePressed(),
    End: () => onEndPressed(),
    Enter: () => onToggleKeyPressed(),
    ' ': () => onToggleKeyPressed(),
  }

  const onKeyDownEvent = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const handler = KEY_EVENTS[event.key]
    if (!handler) {
      return
    }
    event.preventDefault()
    handler()
  }

  return (
    <button type='button' className={props.className} aria-disabled={disabled} id={triggerId} aria-controls={contentId} aria-expanded={isExpanded} disabled={disabled} onClick={() => toggle(value)} onKeyDown={onKeyDownEvent} ref={buttonRef}>
      {props.children}
    </button>
  )
}
