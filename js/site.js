(() => {
  "use strict";
  const regions = document.querySelector(".regions");
  if (regions) {
    function currency(mode) {
      document.querySelectorAll("[data-pk]").forEach(el => el.hidden = mode !== "pk");
      document.querySelectorAll("[data-intl]").forEach(el => el.hidden = mode !== "intl");
      regions.querySelectorAll("[data-show]").forEach(button =>
        button.setAttribute("aria-pressed", String(button.dataset.show === mode)));
    }
    regions.addEventListener("click", event => {
      const button = event.target.closest("[data-show]");
      if (button) currency(button.dataset.show);
    });
    regions.hidden = false;
    currency("pk");
  }
  const filter = document.querySelector(".filters");
  const cards = [...document.querySelectorAll(".archive-item")];
  const count = document.querySelector(".filter-count");
  if (!filter || !cards.length) return;
  function show(category) {
    let visible = 0;
    cards.forEach(card => {
      card.hidden = category !== "all" && card.dataset.category !== category;
      if (!card.hidden) visible++;
    });
    filter.querySelectorAll("[data-filter]").forEach(button => 
      button.setAttribute("aria-pressed", String(button.dataset.filter === category)));
    count.textContent = visible + (visible === 1 ? " project" : " projects");
  }
  filter.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (button) show(button.dataset.filter);
  });
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.hidden) {
      show("all");
      target.scrollIntoView();
    }
  });
  filter.hidden = false;
  show("all");
})();
