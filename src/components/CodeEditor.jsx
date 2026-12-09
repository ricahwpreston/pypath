import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { EditorView } from '@codemirror/view'
import { useProgress } from '../progress/ProgressContext.jsx'

const extensions = [python(), EditorView.lineWrapping]

// A code editor with Python colors, line numbers and auto-indent.
export default function CodeEditor({ value, onChange, label, minHeight = '80px', readOnly = false }) {
  const { progress } = useProgress()
  const theme = progress.settings.theme === 'light' ? 'light' : 'dark'
  return (
    <div className="code-editor" style={{ fontSize: `${progress.settings.fontSize}px` }}>
      <CodeMirror
        value={value}
        onChange={onChange}
        extensions={extensions}
        theme={theme}
        minHeight={minHeight}
        readOnly={readOnly}
        aria-label={label}
        basicSetup={{ foldGutter: false, highlightActiveLine: !readOnly }}
      />
    </div>
  )
}
