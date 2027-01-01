(function () {
  var menu = document.querySelector(".lang-menu");
  // 簡中與繁中是不同頁面、葡文只有 pt-BR 版，不能只看前兩碼
  function pageKey(tag) {
    var t = (tag || "").toLowerCase();
    if (/^zh[-_](cn|sg|hans)/.test(t)) return "zh-hans";
    if (t.slice(0, 2) === "pt") return "pt-br";
    return t.slice(0, 2);
  }
  var current = pageKey(document.documentElement.lang);
  var pages = {
    zh: { url: "/apps/drawguess/", text: "這個頁面有繁體中文版" },
    en: { url: "/apps/drawguess/en/", text: "This page is available in English" },
    'zh-hans': { url: "/apps/drawguess/zh-hans/", text: "这个页面有简体中文版" },
    ja: { url: "/apps/drawguess/ja/", text: "このページには日本語版があります" },
    ko: { url: "/apps/drawguess/ko/", text: "이 페이지는 한국어로도 볼 수 있어요" },
    de: { url: "/apps/drawguess/de/", text: "Diese Seite gibt es auch auf Deutsch" },
    vi: { url: "/apps/drawguess/vi/", text: "Trang này có bản tiếng Việt" },
    th: { url: "/apps/drawguess/th/", text: "หน้านี้มีภาษาไทย" },
    ar: { url: "/apps/drawguess/ar/", text: "هذه الصفحة متوفرة بالعربية" }
  };

  document.addEventListener("click", function (event) {
    if (menu && !menu.contains(event.target)) menu.open = false;
  });

  var wanted = pageKey(navigator.language);
  if (wanted === "zh-hans" && !pages[wanted]) wanted = "zh"; // 沒有簡中頁時仍建議繁中
  if (!pages[wanted] || wanted === current) return;
  try { if (localStorage.getItem("drawguess_lang_dismiss")) return; } catch (e) {}

  var box = document.getElementById("lang-suggest");
  if (!box) return;
  var page = pages[wanted];
  var link = document.createElement("a");
  link.href = page.url;
  link.lang = { zh: "zh-Hant", "zh-hans": "zh-Hans", "pt-br": "pt-BR" }[wanted] || wanted;
  link.dir = wanted === "ar" ? "rtl" : "ltr";
  link.hreflang = link.lang;
  link.textContent = page.text + " →";
  var close = document.createElement("button");
  close.type = "button";
  close.setAttribute("aria-label", "Close language suggestion");
  close.textContent = "×";
  close.addEventListener("click", function () {
    box.classList.remove("show");
    try { localStorage.setItem("drawguess_lang_dismiss", "1"); } catch (e) {}
  });
  box.appendChild(link);
  box.appendChild(close);
  box.classList.add("show");
})();
