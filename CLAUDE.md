# Project: Todo List Website

## Goal

Build a beautiful single-page todo list website by extracting and adapting
the visual style from a reference screenshot I provide.

## How to handle the screenshot

When I share a screenshot of a website I like:

1. Analyze its color palette (backgrounds, surfaces, text, accents)
2. Identify the typography style (font family, weight, size scale)
3. Note the spacing and layout patterns (padding, gaps, border radius)
4. Identify the design language (minimal, glassmorphism, brutalism, dark, light, etc.)
5. Extract any notable UI details (shadows, borders, gradients, animations)
6. Apply all of the above to the todo app — do not copy layout, only visual style

## What to build

A fully functional todo list with:

- Input field + button to add new tasks
- Click or checkbox to mark tasks complete (with strikethrough)
- Delete button per task
- Filter tabs: All / Active / Completed
- Remaining task count
- Empty state message when no tasks exist
- Local storage so tasks persist on page refresh

## Tech stack

- Single file: index.html
- All CSS inside a <style> tag in <head>
- All JavaScript inside a <script> tag before </body>
- Vanilla CSS and JS only — no frameworks, no libraries, no npm
- Google Fonts allowed if the reference design uses a specific font

## File structure

Everything lives in one file:

```
index.html
  ├── <head>
  │     └── <style> — all CSS here
  └── <body>
        ├── app HTML
        └── <script> — all JS here
```

## CSS approach

- Define all design tokens as CSS custom properties on :root
- Use those variables throughout — never hardcode colors or sizes
- Example structure:
  ```css
  :root {
    --bg-primary: ;
    --bg-surface: ;
    --text-primary: ;
    --text-muted: ;
    --accent: ;
    --accent-hover: ;
    --border: ;
    --radius: ;
    --font: ;
  }
  ```
- Fill in values extracted from the reference screenshot

## Responsive design

- Mobile first
- Works on screen widths from 320px to 1440px
- Todo container max-width: 600px, centered
- Comfortable touch targets on mobile (min 44px tap areas)

## Dark mode

- If the reference site is dark themed, build dark by default
- If light themed, add @media (prefers-color-scheme: dark) support
- Swap CSS variables in the dark media query — do not duplicate rules

## Animations

- Subtle transitions on interactions (hover, focus, task completion)
- Task add: fade + slide in from bottom
- Task delete: fade out
- Keep animations under 300ms — nothing flashy unless the reference site is expressive

## Constraints

- Must open directly in browser with no server (file:// protocol)
- No external JS dependencies
- No CSS frameworks (no Tailwind, no Bootstrap)
- Clean semantic HTML (use ul/li for task list, label for checkboxes)
- Accessible: keyboard navigable, focus visible, aria labels where needed

## Output

- Single file: index.html
- Production-ready, no placeholder comments left in
- Fully working on first open

## Example prompt to start

"Here is the screenshot of the website I want to copy the style from.
Build the todo list app matching its visual design."
