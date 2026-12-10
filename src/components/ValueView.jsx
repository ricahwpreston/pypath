// Draws one variable's value from the step-through trace.
// Lists and tuples become a row of boxes with their index under each.

function plain(value) {
  if (value === null || value === undefined) return 'None'
  if (typeof value === 'string') return JSON.stringify(value)
  if (typeof value === 'boolean') return value ? 'True' : 'False'
  if (typeof value === 'object') {
    if (value.type === 'function') return `function ${value.name}`
    if (value.type === 'other') return value.repr
    const inner = (value.items || [])
      .map((item) => (Array.isArray(item) ? `${plain(item[0])}: ${plain(item[1])}` : plain(item)))
      .join(', ')
    if (value.type === 'list') return `[${inner}]`
    if (value.type === 'deque') return `deque([${inner}])`
    if (value.type === 'tuple') return `(${inner})`
    if (value.type === 'set') return `{${inner}}`
    if (value.type === 'dict') return `{${inner}}`
  }
  return String(value)
}

export default function ValueView({ name, value }) {
  if (value && typeof value === 'object' && (value.type === 'list' || value.type === 'tuple' || value.type === 'deque')) {
    const items = value.items || []
    return (
      <ol className="value-boxes" aria-label={`${name}: ${value.type} of ${items.length} item${items.length === 1 ? '' : 's'}`}>
        {items.map((item, i) => (
          <li key={i} className="value-box">
            <span className="value-box-value">{plain(item)}</span>
            <span className="value-box-index">index {i}</span>
          </li>
        ))}
        {items.length === 0 && <li className="value-box value-box-empty">empty</li>}
      </ol>
    )
  }
  if (value && typeof value === 'object' && value.type === 'dict') {
    return (
      <dl className="value-dict" aria-label={`${name}: dict of ${value.items.length} keys`}>
        {value.items.map(([k, v], i) => (
          <div key={i} className="value-dict-row">
            <dt>{plain(k)}</dt>
            <dd>{plain(v)}</dd>
          </div>
        ))}
      </dl>
    )
  }
  return <code>{plain(value)}</code>
}
