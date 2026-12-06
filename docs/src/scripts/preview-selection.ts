// CSS reveals the action bar. The example owns selection, filtering and counts.
document.addEventListener("astro:page-load", () => {
  for (const region of document.querySelectorAll<HTMLElement>(
    "[data-batch-preview]",
  )) {
    const all = region.querySelector<HTMLInputElement>(
      "thead input[type=checkbox]",
    )!;
    const rows = Array.from(
      region.querySelectorAll<HTMLInputElement>("tbody input[type=checkbox]"),
    );
    const search = region.querySelector<HTMLInputElement>("input[type=search]");
    const bar = region.querySelector<HTMLElement>(".pl-c-action-bar")!;
    const count = region.querySelector<HTMLElement>(".pl-c-action-bar__count")!;
    const clear = region.querySelector<HTMLButtonElement>(
      "[data-clear-selection]",
    )!;
    const empty = region.querySelector<HTMLElement>("[data-no-matches]");

    function sync() {
      const query = search?.value.trim().toLowerCase() ?? "";
      let visible = 0;
      const selected: HTMLInputElement[] = [];
      for (const input of rows) {
        const row = input.closest("tr")!;
        row.hidden = !row.textContent.toLowerCase().includes(query);
        if (row.hidden) input.checked = false;
        else visible++;
        row.setAttribute("aria-selected", String(input.checked));
        if (input.checked) selected.push(input);
      }
      all.disabled = visible === 0;
      all.checked = visible > 0 && selected.length === visible;
      all.indeterminate = selected.length > 0 && selected.length < visible;
      if (bar.dataset.position === "inline") bar.hidden = selected.length === 0;
      const amounts = selected
        .map((input) => input.dataset.amount)
        .filter(Boolean);
      count.textContent = [`${selected.length} selected`, ...amounts].join(
        " · ",
      );
      if (empty) empty.hidden = visible > 0;
    }

    region.onchange = (event) => {
      if (event.target === all) {
        for (const input of rows) input.checked = all.checked;
      }
      sync();
    };
    if (search) search.oninput = sync;
    clear.onclick = () => {
      for (const input of rows) input.checked = false;
      sync();
      all.focus();
    };
    sync();
  }
});
