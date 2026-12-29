// Tooltips and arrow keys for the chart, the copy button, and larger figures on phones. The page works without this file.
const tip = document.createElement("div");
tip.className = "tip";
tip.hidden = true;
tip.setAttribute("aria-hidden", "true");
document.body.append(tip);

const add = (parent, tag, text) => parent.appendChild(Object.assign(document.createElement(tag), { textContent: text }));

function show(mark) {
  const [name, place, ...pairs] = mark.dataset.tip.split("|");
  tip.replaceChildren();
  add(tip, "b", name);
  add(tip, "small", place);
  const list = add(tip, "dl", "");
  for (let i = 0; i < pairs.length; i += 2) { add(list, "dt", pairs[i]); add(list, "dd", pairs[i + 1]); }
  tip.hidden = false;
  const box = mark.getBoundingClientRect();
  const x = Math.min(Math.max(box.left + box.width / 2 - tip.offsetWidth / 2, 8), document.documentElement.clientWidth - tip.offsetWidth - 8);
  const above = box.top - tip.offsetHeight - 12;
  tip.style.left = `${x + scrollX}px`;
  tip.style.top = `${(above < 8 ? box.bottom + 12 : above) + scrollY}px`;
}
const hide = () => { tip.hidden = true; };
document.addEventListener("keydown", (event) => { if (event.key === "Escape") hide(); });

for (const plot of document.querySelectorAll(".plot")) {
  const marks = [...plot.querySelectorAll("[data-tip]")];
  marks[0].tabIndex = 0;
  marks.forEach((mark, i) => {
    mark.addEventListener("focus", () => { for (const other of marks) other.tabIndex = other === mark ? 0 : -1; show(mark); });
    mark.addEventListener("blur", hide);
    mark.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!step || !marks[i + step]) return;
      event.preventDefault();
      marks[i + step].focus();
    });
  });
  // The pointer gets the nearest mark of its row, because marks can lie on top of each other.
  for (const lane of plot.querySelectorAll(".lane")) {
    const own = [...lane.querySelectorAll("[data-tip]")];
    const distance = (mark, x) => { const box = mark.getBoundingClientRect(); return Math.abs(box.left + box.width / 2 - x); };
    const nearest = (x) => own.map((mark) => [distance(mark, x), mark]).filter(([d]) => d < 14).sort(([a], [b]) => a - b)[0]?.[1];
    const point = (hit) => { for (const mark of own) mark.classList.toggle("on", mark === hit); if (hit) show(hit); else hide(); };
    lane.addEventListener("pointermove", (event) => point(event.target.closest("[data-tip]") ?? nearest(event.clientX)));
    lane.addEventListener("pointerleave", () => point());
    lane.addEventListener("click", (event) => {
      const hit = event.target.closest("[data-tip]") ?? nearest(event.clientX);
      if (hit) { hit.focus(); show(hit); }
    });
  }
}

const entry = document.querySelector(".bibtex pre");
const copy = Object.assign(document.createElement("button"), { type: "button", className: "copy", textContent: "Copy" });
const said = document.createElement("span"); // tells screen readers that the copy worked
said.className = "sr";
said.setAttribute("role", "status");
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(entry.textContent);
    copy.textContent = said.textContent = "Copied";
  } catch {
    getSelection().selectAllChildren(entry);
    copy.textContent = "Press Ctrl+C";
  }
  setTimeout(() => { copy.textContent = "Copy"; said.textContent = ""; }, 2000);
});
entry.before(copy, said);

// On a phone a tap enlarges a figure in its place, around the point that was tapped.
for (const link of document.querySelectorAll(".paper-figure a")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !matchMedia("(max-width: 640px)").matches) return;
    event.preventDefault();
    const at = event.offsetX / link.clientWidth;
    link.classList.toggle("large");
    link.scrollLeft = at * link.scrollWidth - link.clientWidth / 2;
  });
}
