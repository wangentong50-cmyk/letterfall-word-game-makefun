// Keyboard + mouse input for LETTERFALL (R3 "SPELL CHASE").
// Letters are queued as typed characters; Enter is a one-shot action.
// Clicking a tile types its letter, exactly like pressing the key.
export const ACTION_SUBMIT = 1; // Enter (also the confirm key on title / over)
export const ACTION_CONFIRM = 8; // Enter on title / game-over screens
export const ACTION_MUTE = 16;

export function createInput(canvas) {
  let letters = ''; // queued typed letters, consumed by the game loop
  let actions = 0;
  let click = null; // {x, y} in canvas CSS pixels, consumed once

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.code === 'Enter') {
      if (!event.repeat) actions |= ACTION_SUBMIT | ACTION_CONFIRM;
      event.preventDefault();
    } else if (event.code === 'KeyM') {
      if (!event.repeat) actions |= ACTION_MUTE;
    } else if (/^Key[A-Z]$/.test(event.code) && !event.repeat) {
      // Every letter key types, S included — there is no shuffle shortcut.
      letters += event.code.slice(3);
      event.preventDefault();
    }
  });

  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    click = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  });

  return {
    /** Letters typed since the last call (uppercase A-Z). */
    takeLetters() {
      const out = letters;
      letters = '';
      return out;
    },
    /** One-shot actions since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** Click position since the last call, or null. */
    takeClick() {
      const out = click;
      click = null;
      return out;
    },
  };
}
