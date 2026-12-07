const frame = document.querySelector("#game");
const start = document.querySelector("#start");
const moves = document.querySelector("#moves");
const restart = document.querySelector("#restart");
const hint = document.querySelector("#hint");
const arrows = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };

function sendKey(code) {
  const view = frame.contentWindow;
  if (!view.cr_getC2Runtime?.()?.running_layout) return;

  for (const type of ["keydown", "keyup"]) {
    const event = new view.KeyboardEvent(type, { bubbles: true, cancelable: true });
    Object.defineProperty(event, "which", { value: code });
    view.document.dispatchEvent(event);
  }
}

document.querySelector(".controls").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-key]");
  if (!button) return;
  if (button === restart) hint.open = false;
  sendKey(Number(button.dataset.key));
});

document.addEventListener("keydown", (event) => {
  if (moves.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const code = arrows[event.key] || (event.code === "KeyR" ? 82 : 0);
  if (!code) return;
  event.preventDefault();
  sendKey(code);
});

function syncControls() {
  const name = frame.contentWindow.cr_getC2Runtime?.()?.running_layout?.name;
  start.disabled = !name;
  start.hidden = !!name && name !== "Menu";
  moves.hidden = !name?.startsWith("Layout");
  hint.hidden = name !== "Layout 1";
}
frame.addEventListener("load", syncControls);
window.setInterval(syncControls, 200);
