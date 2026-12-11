// The pattern roadmap: problems grouped by the pattern they practise.
const DIFFICULTY_ORDER = { easy: 0, medium: 1, hard: 2 }

// Reads patterns.yaml's topics into numbered topics and a lookup by pattern id.
export function buildPatterns(data) {
  const topics = (data?.topics ?? []).map((topic, i) => ({
    id: topic.id,
    title: topic.title,
    number: i, // the first topic is the foundations (0); the chart's topics are 1 to 16
    patterns: (topic.patterns ?? []).map((p) => ({ ...p, topicId: topic.id })),
  }))
  const patternById = {}
  for (const topic of topics) for (const p of topic.patterns) patternById[p.id] = p
  return { topics, patternById }
}

// A pattern's problems: easy first, then medium, then hard; ties keep the course order.
export function problemsInPattern(content, patternId) {
  const inCourseOrder = content.units.flatMap((u) => u.problems)
  return inCourseOrder
    .map((problem, courseIndex) => ({ problem, courseIndex }))
    .filter(({ problem }) => problem.pattern === patternId)
    .sort(
      (a, b) =>
        (DIFFICULTY_ORDER[a.problem.difficulty] ?? 9) - (DIFFICULTY_ORDER[b.problem.difficulty] ?? 9) ||
        a.courseIndex - b.courseIndex,
    )
    .map(({ problem }) => problem)
}

// The problem after this one in its pattern, or null if it's the last.
export function nextInPattern(content, problemId) {
  const problem = content.problemById[problemId]
  if (!problem) return null
  const list = problemsInPattern(content, problem.pattern)
  return list[list.indexOf(problem) + 1] ?? null
}
