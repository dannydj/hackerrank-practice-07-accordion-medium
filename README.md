# Exercise: Accessible Accordion (Compound Component)

## Estimated Time

45–60 minutes (Level 2 — Interview)

## Context

You're building a shared component library for an e-commerce product. The
design system team needs a fully accessible `Accordion` for FAQ pages,
product detail tabs, and a checkout summary. Multiple teams across the
company will consume it, so the API must be flexible (single OR multiple
open at once, controlled OR uncontrolled), and accessibility is
non-negotiable.

## Goal

Implement the `Accordion` family of components (`Accordion`,
`AccordionItem`, `AccordionTrigger`, `AccordionContent`) so that the
provided test suite passes. The starter code already wires the public API
and sets up empty contexts — your job is the behavior, state, ARIA, and
keyboard handling.

## User Stories

- As a user, I can click a section header to reveal its content.
- As a user using `type="single"`, only one section is open at a time.
- As a user using `type="single" collapsible`, I can close the open section
  by clicking it again.
- As a user using `type="multiple"`, I can have any number of sections open.
- As a user with a keyboard, I can move focus between section headers using
  `ArrowDown` / `ArrowUp` / `Home` / `End`, and toggle the focused section
  with `Enter` or `Space`.
- As a user using a screen reader, each section header announces its
  expanded state and is correctly associated with its panel.
- As a developer, I can use the component as **uncontrolled** (`defaultValue`)
  or **controlled** (`value` + `onValueChange`).
- As a developer, I can mark an item as `disabled` and it will not toggle
  or steal keyboard focus.

## Acceptance Criteria

### Rendering & state

- [ ] Renders one button per `AccordionItem`.
- [ ] All items are collapsed by default.
- [ ] `defaultValue` controls the initially expanded item(s) (uncontrolled).
- [ ] `value` + `onValueChange` works as a controlled component.
- [ ] In controlled mode, the component never updates its own state — it
      only calls `onValueChange`.

### Single mode

- [ ] At most one item is expanded at a time.
- [ ] `collapsible={false}` (default): clicking the open item does NOT
      close it.
- [ ] `collapsible={true}`: clicking the open item closes it; in controlled
      mode `onValueChange` is called with `null`.

### Multiple mode

- [ ] Any number of items can be expanded at once.
- [ ] Clicking an open item always closes it.
- [ ] `onValueChange` receives the new array of open values.

### Disabled items

- [ ] `disabled` items do not toggle on click.
- [ ] `disabled` items expose `aria-disabled="true"`.
- [ ] `disabled` items are skipped during keyboard navigation.
- [ ] `disabled` items can still be expanded via `defaultValue` / `value`.

### Accessibility

- [ ] Each trigger is a real `<button>`.
- [ ] Each trigger has `aria-expanded` reflecting the open state.
- [ ] Each trigger has `aria-controls` pointing to its content's `id`.
- [ ] Each content panel uses `role="region"` with `aria-labelledby`
      pointing to its trigger's `id`.
- [ ] Collapsed content is not present in the accessibility tree
      (use conditional rendering or `hidden`).

### Keyboard

- [ ] `ArrowDown` moves focus to the next non-disabled trigger (wraps).
- [ ] `ArrowUp` moves focus to the previous non-disabled trigger (wraps).
- [ ] `Home` focuses the first non-disabled trigger.
- [ ] `End` focuses the last non-disabled trigger.
- [ ] `Enter` and `Space` toggle the focused item (browser default for
      `<button>` is fine — just don't break it).

## File Structure

```txt
src/
  App.tsx
  main.tsx
  setupTests.ts
  components/
    Accordion/
      Accordion.tsx          # Root — state, context, keyboard nav
      AccordionItem.tsx      # Item wrapper — provides per-item context
      AccordionTrigger.tsx   # The header <button>
      AccordionContent.tsx   # The collapsible panel
      AccordionContext.ts    # Two contexts (root + item)
      types.ts               # Public prop types
      index.ts
  tests/
    helpers.tsx
    Accordion.behavior.test.tsx
    Accordion.a11y.test.tsx
    Accordion.keyboard.test.tsx
```

## Public API (do not change)

```tsx
<Accordion
  type="single"
  collapsible
  defaultValue="a"
  // or controlled:
  // value="a" onValueChange={(v) => ...}
>
  <AccordionItem value="a">
    <AccordionTrigger>Section A</AccordionTrigger>
    <AccordionContent>Content A</AccordionContent>
  </AccordionItem>
</Accordion>

<Accordion type="multiple" defaultValue={['a', 'b']}>
  ...
</Accordion>
```

## Commands

```bash
npm install
npm test         # watch mode
npm run test:run # one-shot — use this to confirm everything passes
npm run dev      # play with the FAQ demo in the browser
```

## What You Should Implement

Open these files and follow the `// TODO:` comments:

- `src/components/Accordion/AccordionContext.ts` — design the shape of
  both contexts.
- `src/components/Accordion/Accordion.tsx` — controlled/uncontrolled state,
  toggling logic, trigger registration, root-level keyboard handler.
- `src/components/Accordion/AccordionItem.tsx` — derive `expanded`,
  generate `useId`s, provide item context.
- `src/components/Accordion/AccordionTrigger.tsx` — wire ARIA attributes,
  call toggle, hook up keyboard navigation (or delegate to root).
- `src/components/Accordion/AccordionContent.tsx` — render conditionally
  with `role="region"` and `aria-labelledby`.

You should not need to install any new dependencies.

## Hints (use only if stuck)

- A controlled component is one whose visible state is derived from a
  prop. If `value !== undefined`, never call `setState` for the visible
  value — only call `onValueChange`.
- For keyboard focus management between siblings, a simple approach is to
  let each trigger register a ref into a list maintained in the root
  context (e.g. `Map<string, HTMLButtonElement>`), then implement the
  navigation as a single handler at the root or repeated on each trigger.
- `useId` (React 18+) is the right tool for stable, SSR-safe ids.
- For "skip disabled" navigation, walk the list of registered triggers
  and skip entries where the corresponding item is disabled.

## Evaluation Rubric

| Area | Positive Signal | Concern |
|---|---|---|
| Problem Understanding | Clarifies controlled vs uncontrolled and `single` vs `multiple` early; identifies disabled + keyboard skip as edge cases. | Jumps straight into coding without reading the failing tests. |
| Algorithmic Approach | Picks a clean state model (`Set<string>` or `string \| null`); separates "what is open" from "how to render". | Mixes controlled / uncontrolled state in one variable; recomputes everything on every keystroke. |
| Coding Fluency | Uses React idioms (`useState`, `useId`, `useRef`, `useCallback`, context) without friction. | Reaches for refs to mutate React state; unnecessary `useEffect`s for derived data. |
| Communication | Narrates trade-offs (e.g. why `collapsible` only matters for `single`; why content unmounts when collapsed). | Silent debugging; can't explain why a test fails. |
| Edge Cases & Testing | Re-runs tests frequently; uses failing tests to drive the next change. | Implements a feature, then never re-runs the suite. |
| Frontend Architecture | Uses two separate contexts (root vs item) so children stay simple; trigger registration is encapsulated. | One mega-context; trigger has to know about every item; props drilling. |

## Out of Scope

- Animation / transitions.
- Pixel-perfect styling.
- Server-side rendering correctness beyond `useId`.
- A `forwardRef` API on each subcomponent.
