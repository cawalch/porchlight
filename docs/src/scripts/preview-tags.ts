// Docs-only interactive demo script for tag-input.
document.addEventListener("astro:page-load", () => {
  document
    .querySelectorAll<HTMLElement>(".pl-c-tag-input")
    .forEach((container) => {
      const input = container.querySelector<HTMLInputElement>(
        ".pl-c-tag-input__field",
      );
      if (!input) return;

      const initial = Array.from(container.querySelectorAll(".pl-c-chip"));
      input.form?.addEventListener("reset", () => {
        container
          .querySelectorAll(".pl-c-chip")
          .forEach((chip) => chip.remove());
        input.before(...initial);
      });

      container.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const remove =
          event.target.closest<HTMLButtonElement>(".pl-c-chip__remove");
        if (remove?.disabled) return;
        remove?.closest(".pl-c-chip")?.remove();
        input.focus();
      });

      input.addEventListener("keydown", (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === "Enter" || e.key === ",") {
          e.preventDefault();
          const value = input.value.trim().replace(/^,|,$/g, "");
          if (value && input.reportValidity()) {
            const chip = document.createElement("span");
            chip.className = "pl-c-chip";
            chip.textContent = `${value} `;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "pl-c-chip__remove";
            btn.setAttribute("aria-label", `Remove ${value}`);
            btn.textContent = "x";
            chip.appendChild(btn);
            container.insertBefore(chip, input);
            input.value = "";
          }
        } else if (e.key === "Backspace" && input.value === "") {
          const chips = container.querySelectorAll(".pl-c-chip");
          if (chips.length > 0) {
            chips[chips.length - 1].remove();
          }
        }
      });
    });
});
