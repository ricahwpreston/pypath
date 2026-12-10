// Draws one variable's value from the step-through trace.
// Lists and tuples become a row of boxes with their index under each.
// Objects with a `next` field become a chain (a linked list), objects with
// `left`/`right` become a tree, and other objects show their fields.

const isObject = (v) => v && typeof v === 'object' && v.type === 'object'
const isChain = (v) => isObject(v) && 'next' in v.fields
const isTree = (v) => isObject(v) && ('left' in v.fields || 'right' in v.fields)
const label = (node) => plain('val' in node.fields ? node.fields.val : `${node.cls} ${node.id}`)

// The nodes of a linked list, in order, and how the chain ends.
function chainParts(head) {
  const parts = []
  const valById = {}
  let node = head
  while (isObject(node)) {
    valById[node.id] = label(node)
    parts.push(label(node))
    node = node.fields.next
  }
  let end = 'None'
  if (node && node.type === 'ref') end = `back to node ${valById[node.id] ?? node.id}`
  else if (node && node.type === 'other') end = node.repr
  else if (node !== null && node !== undefined) end = plain(node)
  return { parts, end }
}

// A tree as indented lines: "1", "├─ L: 2", "└─ R: 3".
function treeLines(node, prefix = '', lines = []) {
  const kids = [
    ['L', node.fields.left],
    ['R', node.fields.right],
  ].filter(([, child]) => child !== null && child !== undefined)
  kids.forEach(([side, child], i) => {
    const last = i === kids.length - 1
    const text = isObject(child) ? label(child) : child.type === 'ref' ? `back to node ${child.id}` : plain(child)
    lines.push(`${prefix}${last ? '└─' : '├─'} ${side}: ${text}`)
    if (isTree(child)) treeLines(child, prefix + (last ? '   ' : '│  '), lines)
  })
  return lines
}

function plain(value) {
  if (value === null || value === undefined) return 'None'
  if (typeof value === 'string') return JSON.stringify(value)
  if (typeof value === 'boolean') return value ? 'True' : 'False'
  if (typeof value === 'object') {
    if (value.type === 'function') return `function ${value.name}`
    if (value.type === 'other') return value.repr
    if (value.type === 'ref') return `back to ${value.cls} ${value.id}`
    if (value.type === 'object') {
      if (isChain(value)) {
        const { parts, end } = chainParts(value)
        return [...parts, end].join(' → ')
      }
      if (isTree(value)) return `${value.cls}(${label(value)})`
      const fields = Object.entries(value.fields).map(([k, v]) => `${k}=${plain(v)}`)
      return `${value.cls}(${fields.join(', ')})`
    }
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
  if (isChain(value)) {
    const { parts, end } = chainParts(value)
    return (
      <ol className="value-chain" aria-label={`${name}: linked list`}>
        {parts.map((part, i) => (
          <li key={i} className="value-chain-node">
            <span className="value-box-value">{part}</span>
            <span className="value-chain-arrow" aria-hidden="true">
              {' → '}
            </span>
          </li>
        ))}
        <li className="value-chain-end">{end}</li>
      </ol>
    )
  }
  if (isTree(value)) {
    return (
      <pre className="value-tree" aria-label={`${name}: tree`}>
        {[label(value), ...treeLines(value)].join('\n')}
      </pre>
    )
  }
  if (
    value &&
    typeof value === 'object' &&
    (value.type === 'list' || value.type === 'tuple' || value.type === 'deque')
  ) {
    const items = value.items || []
    return (
      <ol
        className="value-boxes"
        aria-label={`${name}: ${value.type} of ${items.length} item${items.length === 1 ? '' : 's'}`}
      >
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
