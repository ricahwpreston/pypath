import { parse } from 'yaml'

export function parseQuiz(yamlText) {
  const data = parse(yamlText) ?? {}
  return { questions: data.questions ?? [], flashcards: data.flashcards ?? [] }
}

// Practice ladder items:
//   { type: "predict", code, answer }                   read code, guess the output
//   { type: "fill" | "fix", prompt, code, tests, solution }
//   { type: "write", problem }                          a full problem, by its id
export function parsePractice(yamlText) {
  const data = parse(yamlText) ?? {}
  return { practice: data.practice ?? [] }
}
