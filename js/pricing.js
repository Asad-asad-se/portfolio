/* PKR / USD switch in the "What I build" section. */
(function () {
  var group = document.querySelector("#services .regions");
  if (!group) return;
  function show(region) {
    document.querySelectorAll("[data-pk]").forEach(function (el) { el.hidden = region !== "pk"; });
    document.querySelectorAll("[data-intl]").forEach(function (el) { el.hidden = region !== "intl"; });
    group.querySelectorAll("button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.show === region));
    });
  }
  group.addEventListener("click", function (e) {
    if (e.target.dataset.show) show(e.target.dataset.show);
  });
  group.hidden = false;
  show("pk");
})();
