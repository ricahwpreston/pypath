// Switches the color theme ("dark" or "light").
// The theme lives on <html data-theme="...">, so the CSS variables in tokens.css switch.
// Which theme you chose is saved with your progress settings.
export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
}
