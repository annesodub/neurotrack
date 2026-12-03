(function () {
  "use strict";

  var nav = document.querySelector(".main-navigation");
  if (!nav) return;

  var toggle = nav.querySelector(".menu-toggle");
  var menu = nav.querySelector("#primary-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Mobile submenu toggles
  nav.querySelectorAll(".submenu-toggle").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var item = btn.closest(".menu-item");
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
})();
