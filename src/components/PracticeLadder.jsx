import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { useProgress } from "../progress/ProgressContext.jsx";
import { markLadderPassed } from "../progress/store.js";
import { useRunner } from "../runner/useRunner.js";
import CodeEditor from "./CodeEditor.jsx";
import LessonMarkdownText from "./LessonMarkdownText.jsx";
import RunnerStatus from "./RunnerStatus.jsx";
import TestResults, { allTestsPassed } from "./TestResults.jsx";
import "./practice.css";

const KIND_LABELS = {
  predict: "Predict the output",
  fill: "Fill in the blank",
  fix: "Fix the bug",
  write: "Write it yourself",
};

const sameOutput = (a, b) =>
  a
    .replace(/\r/g, "")
    .replace(/\s+$/g, "")
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n") ===
  b
    .replace(/\r/g, "")
    .replace(/\s+$/g, "")
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n");

function PredictRung({ item, onPass }) {
  const { status, run, retry } = useRunner();
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState(null);
  const guessId = useId();

  async function check() {
    const out = await run({ mode: "code", code: item.code });
    const match = !out.error && sameOutput(out.stdout, guess);
    setResult({ ...out, match });
    if (match) onPass();
  }

  return (
    <>
      <p>
        Read the code. What will it print? Type it exactly, one line per printed
        line.
      </p>
      <pre className="code-static">
        <code>{item.code}</code>
      </pre>
      <label className="field-label" htmlFor={guessId}>
        Your guess
      </label>
      <textarea
        id={guessId}
        className="guess-box"
        rows={Math.max(2, item.code.split("\n").length)}
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
      />
      <div className="code-block-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={check}
          disabled={!guess.trim() || status === "failed"}
        >
          Check my guess
        </button>
      </div>
      {result && (
        <div className="code-output" aria-live="polite">
          <p
            className={
              result.match ? "test-summary is-right" : "test-summary is-wrong"
            }
          >
            {result.match
              ? "Matches! Python printed:"
              : "Doesn't match yet. Python printed:"}
          </p>
          <pre className="code-output-text">{result.stdout}</pre>
          {result.error && (
            <pre className="code-output-error">{result.error}</pre>
          )}
        </div>
      )}
    </>
  );
}

function CodeRung({ item, onPass }) {
  const { status, run, retry } = useRunner();
  const [code, setCode] = useState(item.code);
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);

  async function submit() {
    setRunning(true);
    const out = await run({ mode: "tests", code, tests: item.tests });
    setResult(out);
    setRunning(false);
    if (allTestsPassed(out)) onPass();
  }

  return (
    <>
      <LessonMarkdownText>{item.prompt}</LessonMarkdownText>
      <CodeEditor value={code} onChange={setCode} label="Your code" />
      <div className="code-block-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={submit}
          disabled={running || status === "failed"}
        >
          {running ? "Checking…" : "Submit"}
        </button>
        {code !== item.code && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setCode(item.code)}
          >
            Reset
          </button>
        )}
      </div>
      <TestResults result={result} />
    </>
  );
}

export default function PracticeLadder({ lesson, problemById }) {
  const { progress, update } = useProgress();
  const items = lesson.practice.practice;
  const ladder = progress.lessons[lesson.id]?.ladder || {};
  const { status, retry } = useRunner();

  return (
    <>
      <RunnerStatus status={status} onRetry={retry} />
      <ol className="ladder">
        {items.map((item, index) => {
          const problem =
            item.type === "write" ? problemById[item.problem] : null;
          const passed =
            item.type === "write"
              ? progress.problems[item.problem]?.status === "solved"
              : Boolean(ladder[index]);
          const pass = () =>
            update((p) => markLadderPassed(p, lesson.id, index, items.length));
          return (
            <li key={index} className="ladder-rung" data-rung={String(index)}>
              <div className="ladder-rung-head">
                <h3>
                  Rung {index + 1}: {KIND_LABELS[item.type]}
                </h3>
                <span
                  className={passed ? "rung-status is-passed" : "rung-status"}
                >
                  {passed ? "Passed" : "Not passed yet"}
                </span>
              </div>
              {item.type === "predict" && (
                <PredictRung item={item} onPass={pass} />
              )}
              {(item.type === "fill" || item.type === "fix") && (
                <CodeRung item={item} onPass={pass} />
              )}
              {item.type === "write" && problem && (
                <p>
                  Solve a full problem on your own.{" "}
                  <Link
                    to={`/problems/${problem.id}`}
                    aria-label={`Open problem: ${problem.title}`}
                  >
                    {problem.title}
                  </Link>
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}
