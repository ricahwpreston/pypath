import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import RunnableBlock from './RunnableBlock.jsx'
import StepThrough from './StepThrough.jsx'
import Mermaid from './Mermaid.jsx'

// Shows lesson text, turning special code blocks into interactive pieces:
//   ```python run   → code you can edit and run
//   ```python step  → a step-through
//   ```mermaid      → a diagram
export default function LessonMarkdown({ children, figures = {} }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        pre({ node, children: inner }) {
          const codeNode = node?.children?.[0]
          const className = codeNode?.properties?.className?.[0] || ''
          // The word after the language (```python run → "run") arrives as data.meta.
          const meta = codeNode?.data?.meta || ''
          const text = (codeNode?.children || []).map((c) => c.value || '').join('')
          if (className === 'language-mermaid') return <Mermaid chart={text} />
          if (className === 'language-python' && meta === 'run') return <RunnableBlock code={text} />
          if (className === 'language-python' && meta === 'step') return <StepThrough code={text} />
          return <pre className="code-static">{inner}</pre>
        },
        img({ src, alt }) {
          return <img src={figures[src] || src} alt={alt} className="lesson-figure" />
        },
      }}
    >
      {children}
    </ReactMarkdown>
  )
}
