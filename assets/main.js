const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mark = a => esc(a).replace(/오세욱|Oh, S\./g, m => `<b>${m}</b>`);

function renderPapers(filter) {
  const list = document.getElementById("paper-list");
  list.innerHTML = PAPERS
    .filter(p => filter === "all" || (filter === "2020" ? p[0] >= 2020 : p[0] < 2020))
    .map(([y, a, t, v, doi]) => `<li><span class="y">${y}</span><div>
      <div class="t">${doi ? `<a href="${esc(doi)}">${esc(t)}</a>` : esc(t)}</div>
      <div class="a">${mark(a)} · ${esc(v)}</div></div></li>`).join("");
}

const filters = [["all","전체"],["2020","2020년 이후"],["old","2019년 이전"]];
const fbox = document.getElementById("paper-filters");
fbox.innerHTML = filters.map(([k, l], i) =>
  `<button data-k="${k}" aria-pressed="${i === 0}">${l}</button>`).join("");
fbox.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  fbox.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
  renderPapers(b.dataset.k);
});
renderPapers("all");

document.getElementById("book-list").innerHTML = BOOKS.map(([y, a, t, p]) =>
  `<li><span class="y">${y}</span><div><div class="t">${esc(t)}</div>
   <div class="a">${mark(a)} · ${esc(p)}</div></div></li>`).join("");

const renderColumns = (id, rows) => document.getElementById(id).innerHTML = rows.map(([d, t, u]) =>
  `<li><span class="y">${d.replaceAll("-", ".")}</span><div>
   <div class="t"><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></div>
   <div class="a url">${esc(u)}</div></div></li>`).join("");
renderColumns("column-list", COLUMNS);
renderColumns("column-list-journalist", COLUMNS_JOURNALIST);
renderColumns("column-list-sisain", COLUMNS_SISAIN);

document.getElementById("n-mediatoday").textContent = COLUMNS.length;
document.getElementById("n-sisain").textContent = COLUMNS_SISAIN.length;
document.getElementById("n-journalist").textContent = COLUMNS_JOURNALIST.length;
const tabs = document.getElementById("column-tabs");
tabs.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  tabs.querySelectorAll("button").forEach(x => {
    const on = x === b;
    x.setAttribute("aria-selected", on); x.setAttribute("aria-pressed", on);
    document.getElementById(x.dataset.tab).hidden = !on;
  });
});
