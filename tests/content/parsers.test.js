import { describe, it, expect } from 'vitest'
import { parseFrontmatter } from '../../src/content/frontmatter.js'
import { parseLesson, REQUIRED_SECTIONS } from '../../src/content/parseLesson.js'
import { parseProblem } from '../../src/content/parseProblem.js'
import { parseQuiz, parsePractice } from '../../src/content/parseYamlFiles.js'
import { validateContent } from '../../src/content/validateContent.js'

const fence = '```'

const lessonText = `---
id: py-loops
title: "Loops: for and while"
minutes: 20
video:
  url: https://www.youtube.com/watch?v=abc123
  start: 30
  note: Watch from 0:30 to 4:00.
---
## Why this matters
Loops repeat work.

## The big idea
Like calling an attendance list.

## Picture it
${fence}mermaid
flowchart LR
  A --> B
${fence}

## Watch it
The video above.

## Step through it
${fence}python step
for i in range(3):
    print(i)
${fence}

## Try it
${fence}python run
print("hi")
${fence}

## Common mistakes
Off by one.

## Cheat sheet
range(start, stop, step)
`

const problemText = `---
id: two-sum
title: Pair that adds to target
difficulty: easy
pattern: hash-map
function: two_sum
similar: https://leetcode.com/problems/two-sum/
---
## Description
Find two numbers.

## Examples
two_sum([2, 7, 11], 9) returns [0, 1]

## Starter
${fence}python
def two_sum(nums, target):
    pass
${fence}

## Tests
${fence}python
check(two_sum([2, 7, 11], 9), [0, 1])
${fence}

## Hints
1. What do you need to remember?
2. A dict can map a value to its index.

## Solution
${fence}python
def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
${fence}

## Explanation
One pass. O(n) time.
`

describe('frontmatter', () => {
  it('splits YAML data from the body', () => {
    const { data, body } = parseFrontmatter('---\ntitle: Hi\nminutes: 5\n---\nHello\n')
    expect(data).toEqual({ title: 'Hi', minutes: 5 })
    expect(body).toBe('Hello\n')
  })

  it('no frontmatter gives empty data', () => {
    expect(parseFrontmatter('Just text')).toEqual({ data: {}, body: 'Just text' })
  })
})

describe('parseLesson', () => {
  const lesson = parseLesson(lessonText)

  it('reads frontmatter fields', () => {
    expect(lesson.id).toBe('py-loops')
    expect(lesson.title).toBe('Loops: for and while')
    expect(lesson.minutes).toBe(20)
    expect(lesson.video).toEqual({ url: 'https://www.youtube.com/watch?v=abc123', start: 30, note: 'Watch from 0:30 to 4:00.' })
  })

  it('splits every required section by its ## heading', () => {
    expect(Object.keys(lesson.sections)).toEqual(REQUIRED_SECTIONS)
    expect(lesson.sections['The big idea'].trim()).toBe('Like calling an attendance list.')
    expect(lesson.sections['Try it']).toContain('print("hi")')
  })
})

describe('parseProblem', () => {
  const p = parseProblem(problemText)

  it('reads metadata', () => {
    expect(p).toMatchObject({
      id: 'two-sum',
      title: 'Pair that adds to target',
      difficulty: 'easy',
      pattern: 'hash-map',
      function: 'two_sum',
      similar: 'https://leetcode.com/problems/two-sum/',
    })
  })

  it('takes the code out of the Starter, Tests and Solution blocks', () => {
    expect(p.starter).toBe('def two_sum(nums, target):\n    pass\n')
    expect(p.tests).toBe('check(two_sum([2, 7, 11], 9), [0, 1])\n')
    expect(p.solution).toContain('seen = {}')
  })

  it('reads hints as a list', () => {
    expect(p.hints).toEqual(['What do you need to remember?', 'A dict can map a value to its index.'])
  })

  it('keeps description, examples and explanation as markdown', () => {
    expect(p.description.trim()).toBe('Find two numbers.')
    expect(p.examples).toContain('returns [0, 1]')
    expect(p.explanation.trim()).toBe('One pass. O(n) time.')
  })
})

describe('quiz and practice files', () => {
  it('parses questions and flashcards', () => {
    const quiz = parseQuiz(`questions:
  - q: What does len([1, 2, 3]) return?
    choices: ["2", "3", "4"]
    answer: 1
    why: len counts the items.
flashcards:
  - front: Dict lookup time?
    back: O(1) on average.
`)
    expect(quiz.questions[0]).toEqual({ q: 'What does len([1, 2, 3]) return?', choices: ['2', '3', '4'], answer: 1, why: 'len counts the items.' })
    expect(quiz.flashcards).toEqual([{ front: 'Dict lookup time?', back: 'O(1) on average.' }])
  })

  it('missing parts become empty lists', () => {
    expect(parseQuiz('')).toEqual({ questions: [], flashcards: [] })
    expect(parsePractice('')).toEqual({ practice: [] })
  })

  it('parses a fix item with tests and solution', () => {
    const { practice } = parsePractice(`practice:
  - type: fix
    prompt: This should add one.
    code: |
      def inc(x):
          return x - 1
    tests: |
      check(inc(1), 2)
    solution: |
      def inc(x):
          return x + 1
`)
    expect(practice[0]).toEqual({
      type: 'fix',
      prompt: 'This should add one.',
      code: 'def inc(x):\n    return x - 1\n',
      tests: 'check(inc(1), 2)\n',
      solution: 'def inc(x):\n    return x + 1\n',
    })
  })
})

// --- validator -------------------------------------------------------------

function goodContent() {
  const lesson = {
    ...parseLesson(lessonText),
    path: 'units/01-x/lessons/06-loops.md',
    quizPath: 'units/01-x/lessons/06-loops.quiz.yaml',
    practicePath: 'units/01-x/lessons/06-loops.practice.yaml',
    quiz: {
      questions: [0, 1, 2].map((n) => ({ q: `Q${n}`, choices: ['a', 'b'], answer: 0, why: 'w' })),
      flashcards: [{ front: 'f', back: 'b' }],
    },
    practice: {
      practice: [
        { type: 'predict', code: 'print(1)', answer: '1' },
        { type: 'fill', prompt: 'p', code: 'c', tests: 't', solution: 's' },
        { type: 'fix', prompt: 'p', code: 'c', tests: 't', solution: 's' },
        { type: 'write', problem: 'p1' },
      ],
    },
  }
  const problems = ['p1', 'p2', 'p3', 'p4'].map((id) => ({
    ...parseProblem(problemText),
    id,
    path: `units/01-x/problems/${id}.md`,
  }))
  return { units: [{ id: '01-x', lessons: [lesson], problems }] }
}

describe('broken YAML in a content file', () => {
  it('readYaml reports the file and keeps going instead of crashing', async () => {
    const { readYaml } = await import('../../src/content/parseYamlFiles.js')
    const errors = []
    const data = readYaml('why: & oops', 'units/x/lessons/a.quiz.yaml', errors)
    expect(data).toEqual({})
    expect(errors).toHaveLength(1)
    expect(errors[0]).toMatch(/^units\/x\/lessons\/a\.quiz\.yaml: YAML problem on line 1/)
  })

  it('a typo in a lesson or problem header is reported, not a crash', () => {
    const errors = []
    const lesson = parseLesson('---\ntitle: Loops: for and while\n---\n## Why this matters\nx\n', 'units/x/lessons/06-loops.md', errors)
    expect(lesson.sections['Why this matters'].trim()).toBe('x')
    expect(errors[0]).toMatch(/^units\/x\/lessons\/06-loops\.md: YAML problem on line 2/)
    const problem = parseProblem('---\nid: a: b\n---\n## Description\nd\n', 'units/x/problems/a.md', errors)
    expect(problem.description.trim()).toBe('d')
    expect(errors).toHaveLength(2)
  })

  it('validateContent lists load errors first', () => {
    const c = goodContent()
    c.errors = ['units/x/lessons/a.quiz.yaml: YAML problem on line 1 (put the text in "quotes")']
    expect(validateContent(c)[0]).toBe(c.errors[0])
  })
})

describe('validateContent', () => {
  it('good content has no messages', () => {
    expect(validateContent(goodContent())).toEqual([])
  })

  it('reports a missing section', () => {
    const c = goodContent()
    delete c.units[0].lessons[0].sections['Picture it']
    expect(validateContent(c)).toContain("units/01-x/lessons/06-loops.md: missing section 'Picture it'")
  })

  it('Picture it needs a diagram or a figure', () => {
    const c = goodContent()
    c.units[0].lessons[0].sections['Picture it'] = 'Just words.'
    expect(validateContent(c)).toContain("units/01-x/lessons/06-loops.md: 'Picture it' needs a mermaid diagram or a figure")
  })

  it('a figure image counts for Picture it', () => {
    const c = goodContent()
    c.units[0].lessons[0].sections['Picture it'] = '![A list with indexes](figures/list.svg)'
    expect(validateContent(c)).toEqual([])
  })

  it('Step through it needs a python step block', () => {
    const c = goodContent()
    c.units[0].lessons[0].sections['Step through it'] = 'none'
    expect(validateContent(c)).toContain("units/01-x/lessons/06-loops.md: 'Step through it' needs a ```python step block")
  })

  it('Try it needs a python run block', () => {
    const c = goodContent()
    c.units[0].lessons[0].sections['Try it'] = 'none'
    expect(validateContent(c)).toContain("units/01-x/lessons/06-loops.md: 'Try it' needs a ```python run block")
  })

  it('needs a video url', () => {
    const c = goodContent()
    c.units[0].lessons[0].video = undefined
    expect(validateContent(c)).toContain('units/01-x/lessons/06-loops.md: missing video url')
  })

  it('quiz needs 3 to 5 questions', () => {
    const c = goodContent()
    c.units[0].lessons[0].quiz.questions.pop()
    expect(validateContent(c)).toContain('units/01-x/lessons/06-loops.quiz.yaml: needs 3 to 5 questions (has 2)')
  })

  it('quiz answer must be one of the choices', () => {
    const c = goodContent()
    c.units[0].lessons[0].quiz.questions[1].answer = 5
    expect(validateContent(c)).toContain('units/01-x/lessons/06-loops.quiz.yaml: question 2 answer is not one of its choices')
  })

  it('needs at least one flashcard', () => {
    const c = goodContent()
    c.units[0].lessons[0].quiz.flashcards = []
    expect(validateContent(c)).toContain('units/01-x/lessons/06-loops.quiz.yaml: needs at least 1 flashcard')
  })

  it('practice ladder needs every kind of item', () => {
    const c = goodContent()
    c.units[0].lessons[0].practice.practice.splice(2, 1)
    expect(validateContent(c)).toContain("units/01-x/lessons/06-loops.practice.yaml: practice ladder needs at least one 'fix' item")
  })

  it('a write item must name a real problem', () => {
    const c = goodContent()
    c.units[0].lessons[0].practice.practice[3].problem = 'nope'
    expect(validateContent(c)).toContain("units/01-x/lessons/06-loops.practice.yaml: write item points to unknown problem 'nope'")
  })

  it('each unit needs 4 to 10 problems', () => {
    const c = goodContent()
    c.units[0].problems.pop()
    expect(validateContent(c)).toContain('units/01-x: needs 4 to 10 problems (has 3)')
  })

  it('difficulty must be easy, medium or hard', () => {
    const c = goodContent()
    c.units[0].problems[0].difficulty = 'tricky'
    expect(validateContent(c)).toContain('units/01-x/problems/p1.md: difficulty must be easy, medium or hard')
  })

  it('problems need their sections', () => {
    const c = goodContent()
    c.units[0].problems[0].solution = ''
    expect(validateContent(c)).toContain("units/01-x/problems/p1.md: missing section 'Solution'")
  })

  it('ids must be unique', () => {
    const c = goodContent()
    c.units[0].problems[1].id = 'p1'
    expect(validateContent(c)).toContain("duplicate id 'p1' in units/01-x/problems/p1.md and units/01-x/problems/p2.md")
  })
})
