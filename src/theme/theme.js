// Reads and changes the color theme ("dark" or "light").
// The theme lives on <html data-theme="...">, so CSS variables in tokens.css switch.

const KEY = 'pypath-theme'

export function getStoredTheme() {
  try {
    return window.localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  try {
    window.localStorage.setItem(KEY, theme)
  } catch {
    // Storage can be blocked (private mode). The theme still applies for this visit.
  }
}
