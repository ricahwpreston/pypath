import { useEffect, useId, useState } from 'react'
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

// Turns a diagram written as text (```mermaid) into a picture.
export default function Mermaid({ chart }) {
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const { progress } = useProgress()
  const theme = progress.settings.theme
  const [svg, setSvg] = useState('')
  const [failed, setFailed] = useState(false)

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

  if (failed) return <pre className="code-output-error">{`This diagram couldn't be drawn:\n${chart}`}</pre>
  return <div className="mermaid-diagram" role="img" aria-label="Diagram" dangerouslySetInnerHTML={{ __html: svg }} />
}
