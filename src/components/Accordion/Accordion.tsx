import { useEffect, useRef, useState } from 'react'
import { AccordionContext } from './AccordionContext'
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
  // TODO: implement uncontrolled state via useState (seeded from defaultValue).
  // TODO: detect controlled mode (when `value` is provided) and use it instead.
  // TODO: implement a `toggle(value)` function that respects `type` and `collapsible`.
  // TODO: register triggers so keyboard navigation can find them in DOM order.
  // TODO: provide AccordionContext to children.
  const isControlled = 'value' in props && props.value !== undefined
  const isSingle = props.type === 'single'
  const [expandedValues, setExpandedValues] = useState<string | string[] | null | undefined>(props.defaultValue)
  const triggersMap = useRef<Map<string, HTMLButtonElement>>(new Map())

  useEffect(() => {
    if (isSingle) {
      if (isControlled) {
        setExpandedValues(props.value as string)
        return
      }
      setExpandedValues(props.defaultValue as string)
      return
    }

    setExpandedValues(props.defaultValue as string[])
  }, [])

  const toggle = (accordionValue: string) => {
    if (isSingle) {
      if (expandedValues?.includes(accordionValue) && props.collapsible) {
        changeValue(null)
        return
      }
      changeValue(accordionValue)
      return
    }

    if (expandedValues?.includes(accordionValue)) {
      setExpandedValues(prev => [...(prev as string[])].filter(product => product !== accordionValue))
      return
    }
    const newValues = expandedValues ? expandedValues.concat(accordionValue) : [accordionValue]
    changeValue(newValues)
  }

  const changeValue = (currentValues?: string | string[] | null) => {
    if (isControlled && props.onValueChange && props.value) {
      props.onValueChange && props.onValueChange((isSingle ? currentValues : (currentValues as string[])?.concat(props.value)) as string & string[])
      return
    }
    setExpandedValues(currentValues)
  }

  const registerTrigger = ({ value, element }: { value: string; element: HTMLButtonElement }) => {
    triggersMap.current.set(value, element)
  }

  const unregisterTrigger = (value: string) => {
    triggersMap.current.delete(value)
  }

  const state = { expandedValues, toggle, triggersMap: triggersMap.current, registerTrigger, unregisterTrigger }

  return (
    <AccordionContext.Provider value={state}>
      <div className={props.className} data-accordion-root={props.value}>
        {props.children}
      </div>
    </AccordionContext.Provider>
  )
}
