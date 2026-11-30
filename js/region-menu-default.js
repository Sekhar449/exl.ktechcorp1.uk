(function (Drupal, once) {
  "use strict";

  function normalizePath(pathname) {
    if (!pathname) {
      return "";
    }

    var normalized = pathname.replace(/\/$/, "");
    return normalized === "" ? "/" : normalized;
  }

  Drupal.behaviors.regionMenuDefault = {
    attach: function (context) {
      once("region-menu-default", ".region-item.dropdown", context).forEach(function (item) {
        var button = item.querySelector(".exl-region.dropdown-toggle");
        var links = item.querySelectorAll(".dropdown-menu .dropdown-item");

        if (!button || !links.length) {
          return;
        }

        var currentPath = normalizePath(window.location.pathname);
        var matchedLabel = "";

        links.forEach(function (link) {
          var linkPath = "";
          var isActiveLink =
            link.classList.contains("is-active") ||
            link.getAttribute("aria-current") === "page";

          if (isActiveLink) {
            matchedLabel = link.textContent.trim();
          }

          try {
            linkPath = normalizePath(new URL(link.getAttribute("href"), window.location.origin).pathname);
          }
          catch (e) {
            linkPath = "";
          }

          if (linkPath && linkPath === currentPath) {
            matchedLabel = link.textContent.trim();
          }

          link.addEventListener("click", function () {
            button.textContent = link.textContent.trim();
          });
        });

        if (matchedLabel) {
          button.textContent = matchedLabel;
          return;
        }
      });
    }
  };
})(Drupal, once);
