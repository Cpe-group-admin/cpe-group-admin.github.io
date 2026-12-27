// 文案试写：即时计算字符数，并判断哪些词组能由三个字段里的词组成
(() => {
  const root = document.querySelector("[data-desk]");
  if (!root) return;
  const inputs = [...root.querySelectorAll("input")];
  const rows = [...root.querySelectorAll("[data-parts]")];
  const total = root.querySelector("[data-total]");
  const update = () => {
    const text = inputs.map((i) => i.value.toLowerCase()).join("\n");
    const words = new Set(text.split(/[^\p{L}\p{N}\p{M}]+/u));
    // 英文按整个单词比较，中文、日语没有空格，按是否包含比较
    const has = (part) => (/^[\x00-\x7f]+$/.test(part) ? words.has(part) : text.includes(part));
    for (const input of inputs) {
      const count = [...input.value].length;
      const limit = Number(input.dataset.limit);
      const out = input.closest(".field").querySelector("output");
      out.textContent = `${count} / ${limit}`;
      out.className = count > limit ? "over" : count >= limit - 2 ? "ok" : "";
    }
    let covered = 0;
    for (const row of rows) {
      const missing = row.dataset.parts.split("|").filter((p) => !has(p));
      row.classList.toggle("ok", missing.length === 0);
      row.lastElementChild.textContent = missing.length ? root.dataset.missing + missing.join(root.dataset.sep) : root.dataset.ok;
      if (!missing.length) covered += 1;
    }
    total.textContent = `${covered} / ${rows.length}`;
  };
  root.addEventListener("input", update);
  update();
})();
