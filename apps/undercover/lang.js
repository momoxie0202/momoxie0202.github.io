(function () {
  var menu = document.querySelector(".lang-menu");
  // 簡體中文（zh-CN、zh-SG、zh-Hans*）和繁體中文分開，其他語言看前兩碼
  function keyOf(tag) {
    tag = (tag || "").toLowerCase();
    if (/^zh-(cn$|sg$|hans)/.test(tag)) return "zh-hans";
    return tag.slice(0, 2);
  }
  var current = keyOf(document.documentElement.lang);
  var pages = {
    zh: { url: "/apps/undercover/", text: "這個頁面有繁體中文版" },
    en: { url: "/apps/undercover/en/", text: "This page is available in English" },
    vi: { url: "/apps/undercover/vi/", text: "Trang này có bản tiếng Việt" },
    "zh-hans": { url: "/apps/undercover/zh-hans/", text: "这个页面有简体中文版" },
    ru: { url: "/apps/undercover/ru/", text: "Эта страница есть на русском" },
    ja: { url: "/apps/undercover/ja/", text: "このページは日本語でも読めます" },
    tr: { url: "/apps/undercover/tr/", text: "Bu sayfanın Türkçesi de var" },
    th: { url: "/apps/undercover/th/", text: "หน้านี้มีภาษาไทย" }
  };

  document.addEventListener("click", function (event) {
    if (menu && !menu.contains(event.target)) menu.open = false;
  });

  var wanted = keyOf(navigator.language);
  if (!pages[wanted] || wanted === current) return;
  try { if (localStorage.getItem("undercover_lang_dismiss")) return; } catch (e) {}

  var box = document.getElementById("lang-suggest");
  if (!box) return;
  var page = pages[wanted];
  var link = document.createElement("a");
  link.href = page.url;
  link.lang = wanted === "zh" ? "zh-Hant" : wanted === "zh-hans" ? "zh-Hans" : wanted;
  link.hreflang = link.lang;
  link.textContent = page.text + " →";
  var close = document.createElement("button");
  close.type = "button";
  close.setAttribute("aria-label", "Close language suggestion");
  close.textContent = "×";
  close.addEventListener("click", function () {
    box.classList.remove("show");
    try { localStorage.setItem("undercover_lang_dismiss", "1"); } catch (e) {}
  });
  box.appendChild(link);
  box.appendChild(close);
  box.classList.add("show");
})();
