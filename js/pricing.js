(function () {
  var group = document.querySelector("#services .regions");
  if (!group) return;
  function show(region) {
    document.querySelectorAll("#services [data-region]").forEach(function (el) {
      el.hidden = el.dataset.region !== region;
      el.querySelector(".region-name").hidden = true;
    });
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
