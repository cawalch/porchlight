// Preview-only automatic activation. Applications own their tab state.
function activate(tab: HTMLButtonElement) {
  const list = tab.closest('[role="tablist"]');
  if (!list || tab.disabled || tab.getAttribute("aria-disabled") === "true")
    return;
  for (const item of list.querySelectorAll<HTMLButtonElement>(
    'button[role="tab"][aria-controls]',
  )) {
    const selected = item === tab;
    item.tabIndex = selected ? 0 : -1;
    item.setAttribute("aria-selected", String(selected));
    document
      .getElementById(item.getAttribute("aria-controls")!)
      ?.toggleAttribute("hidden", !selected);
  }
}

function reveal(target: Element | null) {
  const panel = target?.closest<HTMLElement>(
    "[data-preview-tabs] > .pl-c-tabs__panel[hidden]",
  );
  if (!panel) return;
  const tab = document.getElementById(
    panel.getAttribute("aria-labelledby") ?? "",
  );
  if (tab instanceof HTMLButtonElement) activate(tab);
}

function revealHash() {
  reveal(document.getElementById(location.hash.slice(1)));
}

document.addEventListener("astro:page-load", revealHash);
window.addEventListener("hashchange", revealHash);
document.addEventListener(
  "invalid",
  (event) => {
    if (event.target instanceof Element) reveal(event.target);
  },
  true,
);

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
  if (link) reveal(document.getElementById(link.hash.slice(1)));
  const tab = event.target.closest<HTMLButtonElement>(
    '[data-preview-tabs] button[role="tab"][aria-controls]',
  );
  if (tab) activate(tab);
});

document.addEventListener("keydown", (event) => {
  const tab = event.target;
  if (
    !(tab instanceof HTMLButtonElement) ||
    !tab.matches('[data-preview-tabs] button[role="tab"][aria-controls]')
  )
    return;
  const list = tab.closest<HTMLElement>('[role="tablist"]')!;
  const tabs = Array.from(
    list.querySelectorAll<HTMLButtonElement>(
      'button[role="tab"][aria-controls]:enabled:not([aria-disabled="true"])',
    ),
  );
  const step = list.matches(":dir(rtl)") ? -1 : 1;
  const index = tabs.indexOf(tab);
  let next: number;
  switch (event.key) {
    case "Home":
      next = 0;
      break;
    case "End":
      next = tabs.length - 1;
      break;
    case "ArrowLeft":
      next = index - step;
      break;
    case "ArrowRight":
      next = index + step;
      break;
    default:
      return;
  }
  event.preventDefault();
  const target = tabs[(next + tabs.length) % tabs.length];
  activate(target);
  target.focus();
});
