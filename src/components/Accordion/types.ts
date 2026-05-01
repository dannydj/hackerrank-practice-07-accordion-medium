import type { ReactNode } from 'react';

export type AccordionSingleProps = {
  type: 'single';
  /**
   * When true, an open item can be closed by clicking its trigger again.
   * When false, the active item stays open until another item is opened.
   * @default false
   */
  collapsible?: boolean;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  /** Controlled value. */
  value?: string | null;
  /** Called when the value changes. */
  onValueChange?: (value: string | null) => void;
};

export type AccordionMultipleProps = {
  type: 'multiple';
  /** Uncontrolled initial value. */
  defaultValue?: string[];
  /** Controlled value. */
  value?: string[];
  /** Called when the value changes. */
  onValueChange?: (value: string[]) => void;
};

export type AccordionProps = (AccordionSingleProps | AccordionMultipleProps) & {
  children: ReactNode;
  className?: string;
};

export type AccordionItemProps = {
  value: string;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
};

export type AccordionTriggerProps = {
  children: ReactNode;
  className?: string;
};

export type AccordionContentProps = {
  children: ReactNode;
  className?: string;
};
