import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

// Plain markdown text (no Run boxes or diagrams): for prompts, problem descriptions and hints.
export default function LessonMarkdownText({ children }) {
  return (
    <div className="md-text">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children || ''}</ReactMarkdown>
    </div>
  )
}
