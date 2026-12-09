import { parse } from 'yaml'

// Reads YAML text. If the file has a mistake, records a plain message in `errors`
// (when given) and returns {} so one broken file can't break the whole site.
export function readYaml(text, path = 'a YAML file', errors = null, lineOffset = 0) {
  try {
    return parse(text) ?? {}
  } catch (err) {
    if (!errors) throw err
    const found = err.linePos?.[0]?.line
    const line = found ? found + lineOffset : null
    errors.push(
      `${path}: YAML problem${line ? ` on line ${line}` : ''} (text with : & { [ # or quotes inside usually needs "quotes" around it). ${err.message.split('\n')[0]}`,
    )
    return {}
  }
}

export function parseQuiz(yamlText, path, errors) {
  const data = readYaml(yamlText, path, errors)
  return { questions: data.questions ?? [], flashcards: data.flashcards ?? [] }
}

// Practice ladder items:
//   { type: "predict", code, answer }                   read code, guess the output
//   { type: "fill" | "fix", prompt, code, tests, solution }
//   { type: "write", problem }                          a full problem, by its id
export function parsePractice(yamlText, path, errors) {
  const data = readYaml(yamlText, path, errors)
  return { practice: data.practice ?? [] }
}
