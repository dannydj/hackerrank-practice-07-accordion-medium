import { useCallback, useMemo, useRef, useState } from 'react'
import { AccordionContext, type AccordionContextValue } from './AccordionContext'
import type { AccordionProps } from './types'

/**
 * Accordion root.
 *
 * Responsibilities:
 *  - Manage which items are expanded (controlled or uncontrolled).
 *  - Support `type="single"` and `type="multiple"`.
 *  - Support `collapsible` for single mode (default false).
 *  - Provide context to AccordionItem / AccordionTrigger / AccordionContent.
 *  - Handle keyboard navigation between triggers (ArrowUp / ArrowDown /
 *    Home / End), wrapping at the ends and skipping disabled items.
 */
export function Accordion(props: AccordionProps) {
  const { type, onValueChange } = props
  const collapsible = props.type === 'single' ? props.collapsible : false
  const isControlled = 'value' in props && props.value !== undefined
  const [internalSingle, setInternalSingle] = useState<string | null>(type === 'single' ? (props.defaultValue ?? null) : null)
  const [internalMultiple, setInternalMultiple] = useState<string[]>(type === 'multiple' ? (props.defaultValue ?? []) : [])
  const current = type === 'single' ? (isControlled ? props.value : internalSingle) : isControlled ? props.value : internalMultiple
  const triggersMap = useRef<Map<string, { el: HTMLButtonElement; disabled: boolean }>>(new Map())

  const toggle = useCallback(
    (accordionValue: string) => {
      if (type === 'single') {
        const currentSingle = isControlled ? props.value : internalSingle
        const isOpen = currentSingle === accordionValue
        if (isOpen) {
          if (collapsible) {
            if (!isControlled) {
              setInternalSingle(null)
            }
            onValueChange?.(null)
          }
          return
        }
        if (!isControlled) {
          setInternalSingle(accordionValue)
        }
        onValueChange?.(accordionValue)
        return
      }

      const currentMulti = isControlled ? (props.value as string[]) : internalMultiple
      const newValues = currentMulti.includes(accordionValue) ? currentMulti.filter(x => x !== accordionValue) : [...currentMulti, accordionValue]
      if (!isControlled) {
        setInternalMultiple(newValues)
      }
      onValueChange?.(newValues)
    },
    [type, collapsible, onValueChange, isControlled, internalSingle, internalMultiple]
  )

  const registerTrigger = useCallback((value: string, element: HTMLButtonElement, disabled: boolean) => {
    triggersMap.current.set(value, { el: element, disabled: disabled })
  }, [])

  const unregisterTrigger = useCallback((value: string) => {
    triggersMap.current.delete(value)
  }, [])

  const expandedSet = useMemo(() => new Set(Array.isArray(current) ? current : current ? [current] : []), [current])

  const getOrderedItems = useCallback(() => Array.from(triggersMap.current.entries()), [])

  const onKeyDownEvent = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement
      const triggers = getOrderedItems()
      const currentIndex = triggers.findIndex(([, t]) => t.el === target)

      if (currentIndex === -1) {
        return
      }

      const focusAt = (idx: number) => {
        triggers[idx]?.[1].el.focus()
        event.preventDefault()
      }

      const step = (dir: 1 | -1) => {
        const numberOfTriggers = triggers.length
        for (let i = 1; i <= numberOfTriggers; i++) {
          const idx = (currentIndex + dir * i + numberOfTriggers * i) % numberOfTriggers
          if (!triggers[idx][1].disabled) {
            return focusAt(idx)
          }
        }
      }

      const firstEnabled = () => {
        const idx = triggers.findIndex(([, t]) => !t.disabled)
        if (idx >= 0) {
          focusAt(idx)
        }
      }

      const lastEnabled = () => {
        for (let i = triggers.length - 1; i >= 0; i--) {
          if (!triggers[i][1].disabled) {
            return focusAt(i)
          }
        }
      }

      const events: { [key: string]: () => void } = {
        ArrowDown: () => step(1),
        ArrowUp: () => step(-1),
        Home: () => firstEnabled(),
        End: () => lastEnabled(),
      }

      const handler = events[event.key]
      if (!handler) {
        return
      }
      handler()
    },
    [toggle]
  )

  const ctx: AccordionContextValue = useMemo(() => ({ toggle, registerTrigger, unregisterTrigger, expandedSet }), [toggle, registerTrigger, unregisterTrigger, expandedSet])

  return (
    <AccordionContext.Provider value={ctx}>
      <div className={props.className} data-accordion-root='' onKeyDown={onKeyDownEvent}>
        {props.children}
      </div>
    </AccordionContext.Provider>
  )
}
