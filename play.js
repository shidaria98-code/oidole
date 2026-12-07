const frame = document.querySelector("#game");
const start = document.querySelector("#start");
const moves = document.querySelector("#moves");
const restart = document.querySelector("#restart");
const hint = document.querySelector("#hint");
const arrows = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };

function sendKey(code) {
  const view = frame.contentWindow;
  if (!view.cr_getC2Runtime?.()?.running_layout) return;

  const doc = view.jQuery(view.document);
  doc.trigger(view.jQuery.Event("keydown", { which: code, keyCode: code }));
  window.setTimeout(() => {
    doc.trigger(view.jQuery.Event("keyup", { which: code, keyCode: code }));
  }, 90);
}

document.querySelector(".controls").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-key]");
  if (!button) return;
  const view = frame.contentWindow;
  const runtime = view.cr_getC2Runtime?.();
  const name = runtime?.running_layout?.name;
  if (button === start && name === "Menu") {
    const audio = runtime.types_by_index[6].instances[0];
    if (audio) view.cr.plugins_.Audio.prototype.acts.StopAll.call(audio);
    runtime.system.acts.NextPrevLayout.call(runtime.system, 0);
  } else if (button === restart && name?.startsWith("Layout")) {
    hint.open = false;
    runtime.system.acts.RestartLayout.call(runtime.system);
  } else if (button !== start && button !== restart) {
    sendKey(Number(button.dataset.key));
  }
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
