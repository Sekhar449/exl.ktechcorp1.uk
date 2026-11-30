(function ($, Drupal) {
  "use strict";

  const DATA_ATTR_PREFIX = "data-dl-";
  const BOUND_ATTR = "data-exl-bs5-dl-bound";
  const DEBUG_ENABLED =
    window.location.search.indexOf("dl_debug=1") !== -1 ||
    window.localStorage.getItem("dl_debug") === "1";

  const normalizeEventName = (eventName) => {
    if (!eventName) return "";
    const value = String(eventName).trim();
    if (value === "file_downlaod") return "file_download";
    if (value === "form_abondonment") return "form_abandonment";
    return value;
  };

  const normalizeText = (value) => String(value || "").replace(/\s+/g, " ").trim();

  const getElementText = (element) => {
    if (!element) return "";
    if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
      return normalizeText(element.value || "");
    }
    return normalizeText(
      element.textContent || element.getAttribute("aria-label") || element.getAttribute("title") || ""
    );
  };

  const attrNameToParamKey = (attrName) =>
    attrName.slice(DATA_ATTR_PREFIX.length).replace(/-+/g, "_");

  const collectDlParamsFromElement = (element) => {
    const params = {};
    if (!element || !element.attributes) return params;

    for (const attr of Array.from(element.attributes)) {
      if (!attr || !attr.name || !attr.name.startsWith(DATA_ATTR_PREFIX)) continue;
      if (
        attr.name === "data-dl-event" ||
        attr.name === "data-dl-view-event" ||
        attr.name === "data-dl-disable"
      ) {
        continue;
      }

      const key = attrNameToParamKey(attr.name);
      if (attr.value !== "" && attr.value != null) {
        params[key] = attr.value;
      }
    }

    return params;
  };

  const pushDataLayerEvent = (eventName, params = {}) => {
    const normalizedEventName = normalizeEventName(eventName);
    if (!normalizedEventName) return;

    window.dataLayer = window.dataLayer || [];
    const payload = {
      event: normalizedEventName,
      ...params,
    };
    window.dataLayer.push(payload);

    if (DEBUG_ENABLED) {
      // Debug mode for local verification. Enable with ?dl_debug=1 or localStorage.setItem('dl_debug','1').
      console.log("[wmd-analytics] dataLayer.push", payload);
    }
  };

  const closestTrackedElement = (startElement) => {
    if (!startElement) return null;
    if (startElement.closest) {
      return startElement.closest("[data-dl-event]:not([data-dl-disable]), [data-event]:not([data-disable])");
    }

    let element = startElement;
    while (element && element !== document) {
      if (
        element.getAttribute &&
        ((element.getAttribute("data-dl-event") && !element.getAttribute("data-dl-disable")) ||
          (element.getAttribute("data-event") && !element.getAttribute("data-disable")))
      ) {
        return element;
      }
      element = element.parentNode;
    }

    return null;
  };

  const trackLegacyClick = (trackedElement) => {
    const eventName = trackedElement.getAttribute("data-event");
    if (!eventName) return;

    pushDataLayerEvent(eventName, {
      current_page: window.location.pathname,
      section_name: trackedElement.getAttribute("data-section") || "",
      link_url: trackedElement.href || trackedElement.getAttribute("href") || "",
      link_id: trackedElement.id || "",
      link_classes: trackedElement.className || "",
      link_text: getElementText(trackedElement),
    });
  };

  const trackDlClick = (trackedElement) => {
    const eventName = trackedElement.getAttribute("data-dl-event");
    if (!eventName) return;

    const params = collectDlParamsFromElement(trackedElement);
    if (!params.click_text) {
      params.click_text = getElementText(trackedElement);
    }
    pushDataLayerEvent(eventName, params);
  };

  const bindViewObservers = (root) => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries, io) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          io.unobserve(entry.target);
          const viewEvent = entry.target.getAttribute("data-dl-view-event");
          if (!viewEvent) return;

          pushDataLayerEvent(viewEvent, collectDlParamsFromElement(entry.target));
        });
      },
      { threshold: 0.5 }
    );

    root
      .querySelectorAll("[data-dl-view-event]:not([data-dl-disable])")
      .forEach((element) => observer.observe(element));
  };

  const attachGlobalListeners = (context) => {
    const root = context && context.ownerDocument ? context.ownerDocument : document;
    if (!root || !root.documentElement) return;
    if (root.documentElement.getAttribute(BOUND_ATTR)) return;

    root.documentElement.setAttribute(BOUND_ATTR, "1");

    root.addEventListener(
      "click",
      (event) => {
        const trackedElement = closestTrackedElement(event.target);
        if (!trackedElement) return;

        if (trackedElement.getAttribute("data-dl-event")) {
          trackDlClick(trackedElement);
          return;
        }

        trackLegacyClick(trackedElement);
      },
      true
    );

    bindViewObservers(root);
  };

  Drupal.behaviors.datalayer_gtm = {
    attach: function (context) {
      $(once("datalayer_gtm", context === document ? "html" : context)).each(function () {
        attachGlobalListeners(context);
      });
    },
  };
})(jQuery, Drupal);