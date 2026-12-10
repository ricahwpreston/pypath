import { lazy, Suspense } from 'react'

// CodeMirror is large, so it downloads only on pages that have code to edit.
const CodeMirrorEditor = lazy(() => import('./CodeMirrorEditor.jsx'))

// A code editor with Python colors, line numbers and auto-indent.
// While the editor downloads, a plain text box shows the same code.
export default function CodeEditor(props) {
  const { value, onChange, label, readOnly = false } = props
  const fallback = (
    <div className="code-editor">
      <textarea
        className="code-editor-fallback"
        aria-label={label}
        value={value}
        readOnly={readOnly}
        spellCheck={false}
        rows={Math.max(3, value.split('\n').length)}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  )
  return (
    <Suspense fallback={fallback}>
      <CodeMirrorEditor {...props} />
    </Suspense>
  )
}
