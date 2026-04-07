# browser-guidelines

Figma-style ruler guides for your running React or Next.js app. Drop pixel-precise horizontal and vertical guides directly in the browser while you're building — no browser extension, no dependencies, ~150 lines.

---

## How it works

Press **G** to enter edit mode. Click anywhere to drop a guide. That's it.

| Key | Action |
|-----|--------|
| `G` | Toggle edit mode (crosshair cursor + live coordinates) |
| Click | Drop a horizontal guide at that Y position |
| Shift+click | Drop a vertical guide at that X position |
| Click a guide | Remove it (while in edit mode) |
| `H` | Hide / show all guides |
| `C` | Clear all guides |

Guides show their pixel position and **never block page interaction** when you're not in edit mode. They reset on page refresh — they're a scratchpad, not persistent state.

---

## Installation

No package. Just copy the file.

**TypeScript (Next.js App Router):** copy [`Guidelines.tsx`](./Guidelines.tsx)

**JavaScript (Vite, CRA, Next.js Pages Router):** copy [`Guidelines.jsx`](./Guidelines.jsx)

---

## Setup

### Next.js App Router

```tsx
// app/layout.tsx
import Guidelines from '@/components/Guidelines'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Guidelines />
      </body>
    </html>
  )
}
```

### Vite / CRA

```tsx
// App.tsx or main.tsx
import Guidelines from './components/Guidelines'

function App() {
  return (
    <>
      <Router>...</Router>
      <Guidelines />
    </>
  )
}
```

### Dev only (recommended for most projects)

```tsx
{process.env.NODE_ENV === 'development' && <Guidelines />}
```

---

## Notes

- All styles are inline — no CSS file needed, no class name conflicts
- The `'use client'` directive at the top of `Guidelines.tsx` is required for Next.js App Router only; remove it for Vite or Pages Router
- Keyboard shortcuts are guarded against `metaKey`/`ctrlKey` and `HTMLInputElement` targets so they don't fire while you're typing

---

## License

MIT — [Chris Sledge](https://chrissledge.com)
