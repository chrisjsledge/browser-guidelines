'use client' // Next.js App Router only — remove for Vite/CRA

import { useState, useEffect, useCallback } from 'react'

interface Guide {
  id: number
  axis: 'h' | 'v'
  pos: number
}

let nextId = 0

const LABEL_COLOR = '#f05'
const LINE_COLOR  = 'rgba(255, 0, 85, 0.6)'

export default function Guidelines() {
  const [editing,  setEditing]  = useState(false)
  const [guides,   setGuides]   = useState<Guide[]>([])
  const [visible,  setVisible]  = useState(true)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // G — edit mode · H — hide/show · C — clear
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.target instanceof HTMLInputElement) return
      if (e.key === 'g') setEditing(a => !a)
      if (e.key === 'h') setVisible(v => !v)
      if (e.key === 'c') setGuides([])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY })
  }, [])

  function onOverlayClick(e: React.MouseEvent) {
    if ((e.target as HTMLElement).dataset.guide) return
    const axis = e.shiftKey ? 'v' : 'h'
    const pos  = axis === 'h' ? e.clientY : e.clientX
    setGuides(gs => [...gs, { id: nextId++, axis, pos }])
  }

  function removeGuide(id: number) {
    setGuides(gs => gs.filter(g => g.id !== id))
  }

  return (
    <>
      {/* Badge — shows when guides exist and edit mode is off */}
      {guides.length > 0 && !editing && (
        <div
          onClick={() => setVisible(v => !v)}
          style={{
            position: 'fixed',
            top: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 10,
            fontFamily: 'monospace',
            color: LABEL_COLOR,
            background: 'rgba(0,0,0,0.06)',
            padding: '3px 8px',
            borderRadius: 4,
            userSelect: 'none',
            cursor: 'pointer',
            zIndex: 99999,
          }}
        >
          <span onClick={() => setVisible(v => !v)} style={{ cursor: 'pointer' }}>
            {guides.length} guide{guides.length !== 1 ? 's' : ''} · {visible ? 'hide' : 'show'}
          </span>
          {' · '}
          <span onClick={e => { e.stopPropagation(); setGuides([]) }} style={{ cursor: 'pointer' }}>clear</span>
          {' · G edit · C clear'}
        </div>
      )}

      {/* Guides — never block clicks */}
      {visible && guides.map(g => g.axis === 'h' ? (
        <div
          key={g.id}
          data-guide="1"
          onClick={editing ? () => removeGuide(g.id) : undefined}
          style={{
            position: 'fixed',
            top: g.pos,
            left: 0,
            right: 0,
            height: 1,
            background: LABEL_COLOR,
            zIndex: 99998,
            pointerEvents: editing ? 'all' : 'none',
            cursor: editing ? 'pointer' : 'default',
          }}
        >
          <span style={{ position: 'absolute', right: 4, top: 2, fontSize: 10, fontFamily: 'monospace', color: LABEL_COLOR, userSelect: 'none' }}>
            y {g.pos}
          </span>
        </div>
      ) : (
        <div
          key={g.id}
          data-guide="1"
          onClick={editing ? () => removeGuide(g.id) : undefined}
          style={{
            position: 'fixed',
            left: g.pos,
            top: 0,
            bottom: 0,
            width: 1,
            background: LABEL_COLOR,
            zIndex: 99998,
            pointerEvents: editing ? 'all' : 'none',
            cursor: editing ? 'pointer' : 'default',
          }}
        >
          <span style={{ position: 'absolute', top: 4, left: 2, fontSize: 10, fontFamily: 'monospace', color: LABEL_COLOR, userSelect: 'none' }}>
            x {g.pos}
          </span>
        </div>
      ))}

      {/* Edit overlay — only when editing */}
      {editing && (
        <div
          onMouseMove={onMouseMove}
          onClick={onOverlayClick}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            pointerEvents: 'all',
            cursor: 'crosshair',
          }}
        >
          {/* Live crosshair */}
          <div style={{ position: 'absolute', top: mousePos.y, left: 0, right: 0, height: 1, background: LINE_COLOR, opacity: 0.4, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', left: mousePos.x, top: 0, bottom: 0, width: 1, background: LINE_COLOR, opacity: 0.4, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: mousePos.y + 6, left: mousePos.x + 8, fontSize: 10, fontFamily: 'monospace', color: LABEL_COLOR, pointerEvents: 'none', userSelect: 'none' }}>
            {mousePos.x}, {mousePos.y}
          </div>

          {/* Hint */}
          <div style={{ position: 'fixed', top: 8, left: '50%', transform: 'translateX(-50%)', fontSize: 10, fontFamily: 'monospace', color: LABEL_COLOR, background: 'rgba(0,0,0,0.06)', padding: '3px 8px', borderRadius: 4, userSelect: 'none', pointerEvents: 'none' }}>
            click — H guide · shift+click — V guide · click guide — remove · G — done · H — hide · C — clear
          </div>
        </div>
      )}
    </>
  )
}
