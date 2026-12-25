// ============================================================
//  全ページ共通：ヘッダー・フッター・メニュー・目次
//  ★ メニュー項目やフッターの文言を変えるときは、このファイルの
//    SITE / NAV / UTIL_LINKS / FOOT_LINKS を編集してください。（全ページに反映されます）
// ============================================================

const SITE = {
  name: "普賢岳アーカイブ運営委員会",
  nameEn: "Fugen Archive Development Committee",
  address: "〒000-0000 ○○県○○市 ○○○ 0-0-0",
  email: "fugen.archive.info@gmail.com",
  // ★ 普賢岳アーカイブ（別サイト）のURL。ここを変えると全ページのリンクが変わります。
  archiveUrl: "https://fugen-archive.com/"
};

// グローバルナビゲーション（表示名, リンク先）
const NAV = [
  ["委員会について", "about.html"],
  ["お知らせ", "news.html"],
  ["アーカイブ", "archive.html"],
  ["行事", "events.html"],
  ["資料提供", "materials.html"],
  ["お問い合わせ", "contact.html"]
];

// ヘッダーのいちばん上の細い帯のリンク（表示名, リンク先）
const UTIL_LINKS = [
  ["サイトマップ", "sitemap.html"],
  ["プライバシーポリシー", "privacy.html"]
];

// フッター右側のリンク（表示名, リンク先）
const FOOT_LINKS = [
  ["サイトマップ", "sitemap.html"],
  ["プライバシーポリシー", "privacy.html"],
  ["管理者ログイン", "admin.html"]
];

const li = ([label, href]) => '<li><a href="' + href + '">' + label + "</a></li>";
const EXT = '<span class="sr-only">（外部サイト）</span><span aria-hidden="true"> ↗</span>';

const HEADER_HTML =
  '<a class="skip-link" href="#main">本文へ移動</a>' +
  '<div class="util-bar"><ul class="inner">' + UTIL_LINKS.map(li).join("") + "</ul></div>" +
  '<div class="inner hd-in">' +
    '<a class="logo" href="index.html">' +
      '<img class="logo-mark" src="LOGO.png" alt="" width="54" height="54">' +
      '<span class="logo-text"><span class="logo-ja">' + SITE.name + '</span><span class="logo-en">' + SITE.nameEn + "</span></span>" +
    "</a>" +
    '<a class="hd-cta" data-archive-link>普賢岳アーカイブを見る' + EXT + "</a>" +
    '<button class="menu-toggle" type="button" aria-controls="gnav" aria-expanded="false"><span class="menu-icon" aria-hidden="true"></span><span class="menu-label">メニュー</span></button>' +
  "</div>" +
  '<nav class="gnav" id="gnav" aria-label="グローバルナビゲーション"><ul class="inner">' +
    li(["ホーム", "index.html"]) + NAV.map(li).join("") +
    '<li class="sp-only"><a data-archive-link>普賢岳アーカイブを見る' + EXT + "</a></li>" +
  "</ul></nav>";

const FOOTER_HTML =
  '<div class="inner ft">' +
    '<div class="ft-brand">' +
      '<p class="ft-name">' + SITE.name + "</p>" +
      '<p class="ft-en">' + SITE.nameEn + "</p>" +
      "<p>雲仙・普賢岳に関わる記録・資料を収集・保存し、「普賢岳アーカイブ」として公開・継承します。</p>" +
      '<p>E-mail：<a href="mailto:' + SITE.email + '">' + SITE.email + "</a></p>" +
    "</div>" +
    "<div><h2>サイトのご案内</h2><ul>" + li(["ホーム", "index.html"]) + NAV.map(li).join("") + "</ul></div>" +
    '<div><h2>関連リンク</h2><ul><li><a data-archive-link>普賢岳アーカイブ' + EXT + "</a></li>" + FOOT_LINKS.map(li).join("") + "</ul></div>" +
  "</div>" +
  '<div class="ft-bottom"><div class="inner">&copy; ' + new Date().getFullYear() + " " + SITE.name + "</div></div>" +
  '<a href="#" class="pagetop" aria-label="ページの先頭へ戻る">↑</a>';

document.addEventListener("DOMContentLoaded", () => {
  // ---- ヘッダー・フッター挿入 ----
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (header) header.innerHTML = HEADER_HTML;
  if (footer) footer.innerHTML = FOOTER_HTML;

  // ---- 「本文へ移動」の行き先（<main> に id がなければ付ける） ----
  const main = document.querySelector("main");
  if (main) { if (!main.id) main.id = "main"; main.tabIndex = -1; }
  const skip = document.querySelector(".skip-link");
  if (skip && main) skip.href = "#" + main.id;

  // ---- 普賢岳アーカイブ（別サイト）へのリンク：data-archive-link を付けた <a> に URL を設定 ----
  document.querySelectorAll("[data-archive-link]").forEach(a => {
    a.href = SITE.archiveUrl;
    a.target = "_blank";
    a.rel = "noopener";
  });

  // ---- 現在のページのメニューを強調 ----
  let current = location.pathname.split("/").pop() || "index.html";
  if (current === "ticket.html") current = "contact.html";
  document.querySelectorAll(".gnav a").forEach(a => {
    if (a.getAttribute("href") === current) { a.classList.add("is-current"); a.setAttribute("aria-current", "page"); }
  });

  // ---- スマホ用メニュー開閉 ----
  const toggle = document.querySelector(".menu-toggle");
  const setNav = (open) => {
    document.body.classList.toggle("nav-open", open);
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", open);
    toggle.querySelector(".menu-label").textContent = open ? "閉じる" : "メニュー";
  };
  if (toggle) toggle.addEventListener("click", () => setNav(!document.body.classList.contains("nav-open")));
  document.querySelectorAll(".gnav a").forEach(a => a.addEventListener("click", () => setNav(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setNav(false); });

  // ---- ページの先頭へ戻るボタン（少し読み進めたら出す） ----
  const pagetop = document.querySelector(".pagetop");
  if (pagetop) {
    pagetop.addEventListener("click", e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    let ticking = false;
    const onScroll = () => { ticking = false; pagetop.classList.toggle("is-show", window.scrollY > 500); };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  // ---- 目次（<div class="content" data-toc> のページ。h2 から作ります） ----
  document.querySelectorAll(".content[data-toc]").forEach(buildToc);
});

/** h2 が並ぶ長いページに、左側の目次を作る（今読んでいる章に印が付きます） */
function buildToc(content) {
  const heads = [...content.querySelectorAll(":scope > h2")];
  if (heads.length < 3) return;
  const body = document.createElement("div");
  body.className = "content-body";
  while (content.firstChild) body.appendChild(content.firstChild);
  const nav = document.createElement("nav");
  nav.className = "toc";
  nav.setAttribute("aria-label", "このページの目次");
  const links = heads.map((h, i) => {
    if (!h.id) h.id = "sec-" + (i + 1);
    return '<li><a href="#' + h.id + '">' + h.textContent + "</a></li>";
  });
  nav.innerHTML = "<p>このページの目次</p><ol>" + links.join("") + "</ol>";
  content.append(nav, body);
  content.classList.add("has-toc");
  if (!("IntersectionObserver" in window)) return;
  const as = [...nav.querySelectorAll("a")];
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    as.forEach(a => a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-10% 0px -75% 0px" });
  heads.forEach(h => spy.observe(h));
}
