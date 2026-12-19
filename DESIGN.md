# Biz Novel Studio visual system

## Direction

The official landing page uses an editorial desk and manuscript laboratory as its visual world. The page should feel like a working edition of a book project, with clear evidence of direction, revision, and recovery.

## Tokens

- Paper `#f0eadf` and light paper `#f7f3eb` create the page and sheet surfaces.
- Ink `#1b1b19` carries the main structure and body copy.
- Vermilion `#d7513c` marks decisions, edits, and primary actions.
- Blue `#427e86` marks traceability and supporting evidence.
- Newsreader is bundled locally for the editorial display voice. System sans and monospace stacks carry interface metadata.
- Borders are thin and square-edged. Cards are reserved for the two product files and proof screenshots.

## Signature elements

- The hero is a three-column editorial desk with an edition rail, manuscript sheet, and margin notes.
- Metadata uses short archival labels such as `BNS / 2026`, `REV. 06`, and `FILE 01`.
- Proof marks use CSS linework, crop marks, registration marks, and red pencil circles. They do not carry product meaning alone.
- Product cards behave like two project files. Their tab labels identify the intended working mode.

## Content and interaction

- Chinese is the default language. The existing language toggle switches the same content to English without a route change.
- The primary path is product selection, followed by the live demo or the relevant GitHub repository.
- Product screenshots remain the source of interface proof.

## Responsive behavior

- Desktop keeps the edition rail, editorial copy, and manuscript sheet in one opening composition.
- Tablet moves the manuscript below the copy and stacks the two product files.
- Mobile turns the edition rail into a compact metadata row, stacks actions, and keeps the manuscript preview after the project ledger.

## Accessibility notes

- Decorative proof marks have `aria-hidden` attributes.
- Product and screenshot images keep descriptive alternative text.
- Navigation, language switching, and mobile menu remain keyboard-accessible native controls.

## Motion system

- The hero enters as a working desk. The paper rises, the editorial marks draw in, and the status strip settles after the sheet.
- Sections below the opening composition reveal once as they enter the viewport. Product files and proof figures respond to hover with a small lift and registration line.
- The workflow list draws a single vermilion progress line as it becomes visible.
- `prefers-reduced-motion: reduce` disables entrance, hover, pulse, and floating motion while preserving all content and focus states.
