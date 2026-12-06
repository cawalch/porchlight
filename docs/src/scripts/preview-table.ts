// Example behavior only. Applications can use the same markup with server sorting.
export function wireTable(
  table: HTMLTableElement,
  toolbar?: HTMLElement | null,
) {
  const body = table.tBodies[0];
  const headers = table.querySelectorAll<HTMLTableCellElement>(
    "thead th[data-sort]",
  );
  const compare = new Intl.Collator("en", { numeric: true });
  function sort(header: HTMLTableCellElement, ascending: boolean) {
    for (const cell of headers) {
      cell.dataset.sort = "";
      cell.removeAttribute("aria-sort");
    }
    header.dataset.sort = ascending ? "asc" : "desc";
    header.setAttribute("aria-sort", ascending ? "ascending" : "descending");
    const records = Array.from(body.rows)
      .filter((row) => !row.classList.contains("pl-c-table__detail"))
      .map((row) => {
        const cell = row.cells[header.cellIndex];
        const detail = row.nextElementSibling;
        return {
          row,
          detail: detail?.classList.contains("pl-c-table__detail")
            ? detail
            : null,
          key: cell.dataset.sortValue ?? cell.textContent.trim(),
        };
      });
    records.sort((a, b) => {
      const numeric = Number(a.key) - Number(b.key);
      const order = Number.isNaN(numeric)
        ? compare.compare(a.key, b.key)
        : numeric;
      return ascending ? order : -order;
    });
    for (const { row, detail } of records) {
      body.append(row);
      if (detail) body.append(detail);
    }
  }
  for (const header of headers) {
    header
      .querySelector("button")
      ?.addEventListener("click", () =>
        sort(header, header.dataset.sort !== "asc"),
      );
  }
  const initial = Array.from(headers).find((cell) => cell.dataset.sort);
  if (initial) sort(initial, initial.dataset.sort === "asc");

  const all = table.querySelector<HTMLInputElement>(
    "thead input[type=checkbox]",
  );
  if (!all) return;
  const checks = Array.from(
    body.querySelectorAll<HTMLInputElement>(
      ".pl-c-table__check input[type=checkbox]",
    ),
  );
  const clear = toolbar?.querySelector<HTMLButtonElement>(
    "[data-clear-selection]",
  );
  const sync = () => {
    const count = checks.filter((input) => input.checked).length;
    all.checked = count > 0 && count === checks.length;
    all.indeterminate = count > 0 && count < checks.length;
    for (const input of checks)
      input.closest("tr")?.setAttribute("aria-selected", String(input.checked));
    const status = toolbar?.querySelector("strong");
    if (status)
      status.textContent = `${count} account${count === 1 ? "" : "s"} selected`;
    toolbar?.querySelectorAll("button").forEach((button) => {
      button.disabled = count === 0;
    });
  };
  table.addEventListener("change", (event) => {
    if (event.target === all)
      for (const input of checks) input.checked = all.checked;
    sync();
  });
  clear?.addEventListener("click", () => {
    for (const input of checks) input.checked = false;
    sync();
    all.focus();
  });
  sync();
}
