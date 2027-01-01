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
    zh: { url: "/apps/truthordare/", text: "這個頁面有繁體中文版" },
    en: { url: "/apps/truthordare/en/", text: "This page is available in English" },
    ja: { url: "/apps/truthordare/ja/", text: "このページには日本語版があります" },
    vi: { url: "/apps/truthordare/vi/", text: "Trang này có bản tiếng Việt" },
    th: { url: "/apps/truthordare/th/", text: "หน้านี้มีภาษาไทย" },
    id: { url: "/apps/truthordare/id/", text: "Halaman ini tersedia dalam Bahasa Indonesia" },
    ru: { url: "/apps/truthordare/ru/", text: "Эта страница есть на русском" },
    'pt-br': { url: "/apps/truthordare/pt-br/", text: "Esta página está disponível em português" },
    ar: { url: "/apps/truthordare/ar/", text: "هذه الصفحة متوفرة بالعربية" }
  };

  document.addEventListener("click", function (event) {
    if (menu && !menu.contains(event.target)) menu.open = false;
  });

  var wanted = pageKey(navigator.language);
  if (wanted === "zh-hans" && !pages[wanted]) wanted = "zh"; // 沒有簡中頁時仍建議繁中
  if (!pages[wanted] || wanted === current) return;
  try { if (localStorage.getItem("truthordare_lang_dismiss")) return; } catch (e) {}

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
    try { localStorage.setItem("truthordare_lang_dismiss", "1"); } catch (e) {}
  });
  box.appendChild(link);
  box.appendChild(close);
  box.classList.add("show");
})();
