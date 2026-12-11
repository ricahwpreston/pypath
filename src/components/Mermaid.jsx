import { useEffect, useId, useRef, useState } from 'react'
import { useProgress } from '../progress/ProgressContext.jsx'

// Diagram colors that match the site's theme.
const DARK = {
  fontSize: '16px',
  background: '#141416',
  primaryColor: '#1B1B1E',
  primaryBorderColor: '#F5C518',
  primaryTextColor: '#F2F2F0',
  secondaryColor: '#241F0C',
  tertiaryColor: '#141416',
  lineColor: '#A3A3A8',
  textColor: '#F2F2F0',
  edgeLabelBackground: '#141416',
}
const LIGHT = {
  fontSize: '16px',
  background: '#FFFFFF',
  primaryColor: '#FAFAF7',
  primaryBorderColor: '#7A5C00',
  primaryTextColor: '#121214',
  secondaryColor: '#FBF3D0',
  tertiaryColor: '#FFFFFF',
  lineColor: '#55555C',
  textColor: '#121214',
  edgeLabelBackground: '#FFFFFF',
}

// Tips are written inside the diagram as comment lines, which Mermaid ignores:
//   %% tip A: What shape A means.
export function parseTips(chart) {
  const tips = {}
  for (const line of chart.split('\n')) {
    const m = line.match(/^\s*%%\s*tip\s+([^:\s]+)\s*:\s*(.+?)\s*$/)
    if (m) tips[m[1]] = m[2]
  }
  return tips
}

// Mermaid names a flowchart shape "<render id>-flowchart-<id>-<n>" and a block shape "<render id>-<id>".
export function nodeIdFromElementId(elementId, renderId) {
  if (!elementId.startsWith(`${renderId}-`)) return null
  const rest = elementId.slice(renderId.length + 1)
  const flow = rest.match(/^flowchart-(.+)-\d+$/)
  return flow ? flow[1] : rest
}

// Turns a diagram written as text (```mermaid) into a picture.
// Shapes with a tip show it when you point at them, tap them or Tab to them.
export default function Mermaid({ chart }) {
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const { progress } = useProgress()
  const theme = progress.settings.theme
  const [svg, setSvg] = useState('')
  const [failed, setFailed] = useState(false)
  const [tipList, setTipList] = useState([]) // [{ id, label, tip }] in drawing order
  const [shown, setShown] = useState(null) // { tip, x, y } while a tip is open
  const boxRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    // Mermaid is big, so it's downloaded only when a page has a diagram.
    import('mermaid')
      .then(({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          theme: 'base',
          fontFamily: "'Space Grotesk', sans-serif",
          flowchart: {
            useMaxWidth: false,
            htmlLabels: true,
            wrappingWidth: 280,
            nodeSpacing: 36,
            rankSpacing: 48,
            padding: 14,
          },
          themeVariables: theme === 'light' ? LIGHT : DARK,
        })
        return mermaid.render(id, chart)
      })
      .then(({ svg: out }) => {
        if (!cancelled) setSvg(out)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [chart, id, theme])

  // After drawing: make each shape with a tip pointable, tappable and focusable.
  useEffect(() => {
    const box = boxRef.current
    if (!svg || !box) return undefined
    const tips = parseTips(chart)
    const list = []
    const cleanups = []
    for (const node of box.querySelectorAll('g.node')) {
      const nodeId = nodeIdFromElementId(node.id, id)
      const tip = nodeId && tips[nodeId]
      if (!tip) continue
      const label = node.textContent.trim()
      list.push({ id: nodeId, label, tip })
      node.classList.add('has-tip')
      node.setAttribute('tabindex', '0')
      node.setAttribute('aria-label', `${label}: ${tip}`)
      const open = () => {
        const shape = node.getBoundingClientRect()
        const frame = box.getBoundingClientRect()
        setShown({ tip, x: shape.left - frame.left + shape.width / 2, y: shape.bottom - frame.top + 8 })
      }
      const close = () => setShown(null)
      // On phones a tap ends with pointerleave; keep the tip open until the shape loses focus.
      const leave = (e) => e.pointerType !== 'touch' && close()
      const onKey = (e) => e.key === 'Escape' && close()
      const handlers = {
        pointerenter: open,
        pointerleave: leave,
        focus: open,
        blur: close,
        click: open,
        keydown: onKey,
      }
      for (const [type, fn] of Object.entries(handlers)) node.addEventListener(type, fn)
      cleanups.push(() => {
        for (const [type, fn] of Object.entries(handlers)) node.removeEventListener(type, fn)
      })
    }
    setTipList(list)
    return () => cleanups.forEach((undo) => undo())
  }, [svg, chart, id])

  if (failed) return <pre className="code-output-error">{`This diagram couldn't be drawn:\n${chart}`}</pre>
  return (
    <figure className="mermaid-figure">
      <div className="mermaid-frame" ref={boxRef}>
        <div className="mermaid-diagram" role="group" aria-label="Diagram" dangerouslySetInnerHTML={{ __html: svg }} />
        {shown && (
          <div className="mermaid-tip" role="tooltip" style={{ left: shown.x ?? 0, top: shown.y ?? 0 }}>
            {shown.tip}
          </div>
        )}
      </div>
      {tipList.length > 0 && (
        <figcaption className="mermaid-tips">
          <span className="mermaid-hint">Point at a shape, tap it, or Tab to it to see what it means.</span>
          <details>
            <summary>What each part means</summary>
            <dl>
              {tipList.map(({ id: key, label, tip }) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>{tip}</dd>
                </div>
              ))}
            </dl>
          </details>
        </figcaption>
      )}
    </figure>
  )
}
