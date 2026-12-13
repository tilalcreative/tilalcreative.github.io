/* Tilal Creative — WhatsApp button.
   To turn it on: put the Tilal business number in TILAL_WA_NUMBER, digits only,
   with country code and no + or spaces (e.g. "201234567890"). Leave it empty and
   nothing renders anywhere on the site. */
var TILAL_WA_NUMBER = "201105167605";

(function () {
  if (!TILAL_WA_NUMBER) return;
  var TILAL_WA_TEXT = "Hello Tilal Creative, I would like to know more about your services.";
  var url = "https://wa.me/" + TILAL_WA_NUMBER + "?text=" + encodeURIComponent(TILAL_WA_TEXT);

  // Inline links: any <a data-wa> gets the number as its href.
  document.querySelectorAll("a[data-wa]").forEach(function (a) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    a.hidden = false;
  });

  // Floating button on every page.
  var css = document.createElement("style");
  css.textContent =
    ".wa-fab{position:fixed;right:20px;bottom:20px;z-index:60;display:inline-flex;align-items:center;gap:10px;" +
    "background:#25D366;color:#0b0b0b;font-weight:700;padding:12px 18px;border-radius:999px;" +
    "box-shadow:0 8px 24px rgba(0,0,0,.35);text-decoration:none;font-size:15px;line-height:1}" +
    ".wa-fab:hover{filter:brightness(1.06)}.wa-fab svg{width:20px;height:20px;flex:0 0 20px}" +
    "@media(max-width:600px){.wa-fab{right:16px;bottom:16px;width:52px;height:52px;padding:0;border-radius:50%;justify-content:center}.wa-fab span{display:none}.wa-fab svg{width:24px;height:24px}body{padding-bottom:88px}}";
  document.head.appendChild(css);

  var a = document.createElement("a");
  a.className = "wa-fab";
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", "Chat with Tilal Creative on WhatsApp");
  a.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.42 1.27 4.86L2 22l5.32-1.32a9.9 9.9 0 0 0 4.72 1.2h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.77.79-3.03-.2-.31a8.17 8.17 0 0 1-1.25-4.28c0-4.52 3.68-8.2 8.2-8.2 2.19 0 4.25.86 5.8 2.4a8.15 8.15 0 0 1 2.4 5.8c0 4.52-3.68 8.17-8.15 8.17zm4.5-6.12c-.25-.12-1.47-.72-1.7-.81-.23-.08-.4-.12-.56.13-.17.25-.65.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.19.21-.58.21-1.08.15-1.19-.06-.11-.23-.17-.48-.29z"/></svg>' +
    '<span>WhatsApp</span>';
  document.body.appendChild(a);
})();
