import { useState } from 'react'
import { useProgress } from '../progress/ProgressContext.jsx'
import { STORAGE_BLOCKED, defaultProgress, exportProgress, importProgress } from '../progress/store.js'
import { localDateString } from '../lib/dates.js'
import './Settings.css'

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

export default function Settings() {
  const { progress, update, storageBlocked } = useProgress()
  const { settings } = progress
  const [pendingFile, setPendingFile] = useState(null) // text of a chosen backup, waiting for "yes"
  const [confirmReset, setConfirmReset] = useState(false)
  const [message, setMessage] = useState(null) // { kind: "status" | "alert", text }

  const setSetting = (key, value) => update((p) => ({ ...p, settings: { ...p.settings, [key]: value } }))

  function exportFile() {
    const blob = new Blob([exportProgress(progress)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `pypath-progress-${localDateString()}.json`
    link.click()
    URL.revokeObjectURL(url)
    setMessage({ kind: 'status', text: `Saved ${link.download} to your downloads.` })
  }

  async function chooseFile(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setPendingFile(await file.text())
    setMessage(null)
    event.target.value = ''
  }

  function confirmImport() {
    try {
      const loaded = importProgress(pendingFile)
      update(() => loaded)
      const lessons = Object.values(loaded.lessons).filter((l) => l.completed).length
      const problems = Object.values(loaded.problems).filter((p) => p.status === 'solved').length
      setMessage({ kind: 'status', text: `Progress imported: ${plural(lessons, 'lesson')}, ${plural(problems, 'problem')}.` })
    } catch (err) {
      setMessage({ kind: 'alert', text: err.message })
    }
    setPendingFile(null)
  }

  function reset() {
    update((p) => ({ ...defaultProgress(), settings: p.settings }))
    setConfirmReset(false)
    setMessage({ kind: 'status', text: 'Progress reset.' })
  }

  return (
    <main className="page settings">
      <h1>Settings</h1>
      {storageBlocked && <p className="settings-warning" role="note">{STORAGE_BLOCKED}</p>}

      <section className="settings-group" aria-labelledby="you-heading">
        <h2 id="you-heading">You</h2>
        <label className="field-label" htmlFor="settings-name">
          Your name
        </label>
        <input id="settings-name" className="text-input" value={settings.name} onChange={(e) => setSetting('name', e.target.value)} />

        <div className="settings-row">
          <div>
            <label className="field-label" htmlFor="goal-weekday">
              Daily goal on weekdays (minutes)
            </label>
            <input
              id="goal-weekday"
              type="number"
              min="10"
              max="600"
              step="5"
              className="text-input"
              value={settings.goalWeekday}
              onChange={(e) => setSetting('goalWeekday', Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="goal-saturday">
              Daily goal on Saturdays (minutes)
            </label>
            <input
              id="goal-saturday"
              type="number"
              min="10"
              max="600"
              step="5"
              className="text-input"
              value={settings.goalSaturday}
              onChange={(e) => setSetting('goalSaturday', Number(e.target.value) || 0)}
            />
          </div>
        </div>
      </section>

      <section className="settings-group" aria-labelledby="look-heading">
        <h2 id="look-heading">Look</h2>
        <fieldset className="settings-fieldset">
          <legend className="field-label">Theme</legend>
          {['dark', 'light'].map((value) => (
            <label key={value} className="radio-row">
              <input type="radio" name="theme" checked={settings.theme === value} onChange={() => setSetting('theme', value)} />
              {value === 'dark' ? 'Dark' : 'Light'}
            </label>
          ))}
        </fieldset>
        <label className="field-label" htmlFor="font-size">
          Code font size: {settings.fontSize}px
        </label>
        <input
          id="font-size"
          type="range"
          min="13"
          max="20"
          value={settings.fontSize}
          onChange={(e) => setSetting('fontSize', Number(e.target.value))}
        />
      </section>

      <section className="settings-group" aria-labelledby="backup-heading">
        <h2 id="backup-heading">Your progress</h2>
        <p>
          Your progress is saved in this browser only. Export a backup now and then, and import it on another computer or after
          clearing your browser.
        </p>
        <div className="settings-actions">
          <button type="button" className="btn btn-primary" onClick={exportFile}>
            Export progress
          </button>
          <label className="btn btn-secondary file-button">
            Choose a progress file
            <input type="file" accept=".json,application/json" className="visually-hidden" onChange={chooseFile} />
          </label>
          <button type="button" className="btn btn-secondary" onClick={() => setConfirmReset(true)}>
            Reset progress
          </button>
        </div>

        {pendingFile !== null && (
          <div className="confirm-box" role="group" aria-label="Confirm import">
            <p>Replace your current progress with this file?</p>
            <button type="button" className="btn btn-primary" onClick={confirmImport}>
              Yes, replace it
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setPendingFile(null)}>
              Cancel
            </button>
          </div>
        )}

        {confirmReset && (
          <div className="confirm-box" role="group" aria-label="Confirm reset">
            <p>Erase all your progress? Your settings stay. This can't be undone, so export a backup first if you might want it back.</p>
            <button type="button" className="btn btn-primary" onClick={reset}>
              Yes, erase my progress
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
          </div>
        )}

        {message && (
          <p role={message.kind} className={message.kind === 'alert' ? 'settings-message is-wrong' : 'settings-message'}>
            {message.text}
          </p>
        )}
      </section>
    </main>
  )
}
