// ============================================================
//  会員まわりのページは、普賢岳アーカイブ（fugen-archive.com）へ移りました。
//  このサイトの古いページ（入会案内・申込・会員ログイン・会員サイト・会員証の確認・
//  電子署名・理事会の審査）を開いた人を、移った先へ送ります。
//  URL の ?以降（会員証の t= など）はそのまま引き継ぎます。
// ============================================================
(function () {
  var FUGEN = "https://fugen-archive.com";
  var page = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
  var q = new URLSearchParams(location.search);
  var hash = location.hash.replace(/^#/, "").split("/")[0];

  // 会員サイト（member.html#…）の行き先
  var PORTAL = { news: "news", events: "events", docs: "docs", consent: "consent", votes: "votes", card: "card", profile: "profile" };

  var to;
  switch (page) {
    case "join": to = "/membership"; break;
    case "apply":
      // 旧サイトの「正会員」は「特別会員」になりました
      var type = q.get("type") === "student" ? "student" : q.get("type") ? "special" : "";
      to = "/membership/apply" + (type ? "?type=" + type : "");
      break;
    case "apply-done":
    case "member-login": to = "/membership/portal"; break;
    case "member": to = "/membership/portal" + (PORTAL[hash] ? "/" + PORTAL[hash] : ""); break;
    case "verify": to = "/membership/verify" + location.search; break;
    case "sign": to = "/membership/sign" + location.search; break;
    case "consent-verify": to = "/membership/consent-verify" + location.search; break;
    case "review": to = "/membership/review" + location.search; break;
    default: to = "/membership";
  }
  location.replace(FUGEN + to);
})();
