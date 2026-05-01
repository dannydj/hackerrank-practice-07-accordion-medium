import type { ReactNode } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/Accordion';

export type ItemSpec = {
  value: string;
  trigger: string;
  content: string;
  disabled?: boolean;
};

export const DEFAULT_ITEMS: ItemSpec[] = [
  { value: 'a', trigger: 'Section A', content: 'Content A' },
  { value: 'b', trigger: 'Section B', content: 'Content B' },
  { value: 'c', trigger: 'Section C', content: 'Content C' },
];

export function renderItems(items: ItemSpec[]): ReactNode {
  return items.map((item) => (
    <AccordionItem key={item.value} value={item.value} disabled={item.disabled}>
      <AccordionTrigger>{item.trigger}</AccordionTrigger>
      <AccordionContent>{item.content}</AccordionContent>
    </AccordionItem>
  ));
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
