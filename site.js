function $(s) { return document.querySelector(s); }
function img(p, n) { return "emails/" + p.slug + "-" + n + "." + (p.ext || "webp"); }
function find(slug) { return PROJECTS.filter(function (p) { return p.slug == slug; })[0]; }
function tint(p) { return "--c:" + p.color + ";--t:" + p.text; }

function tiles(list) {
  return '<div class="grid r' + (list.length % 3) + '">' + list.map(function (p) {
    var n = p.emails.length;
    return '<a href="case.html#' + p.slug + '" style="' + tint(p) + '"><span class="tile">' + [1, 2, 3].slice(0, Math.min(3, n)).map(function (k) { return '<img loading="lazy" src="' + img(p, k) + '" alt="">'; }).join("") + "</span><b>" + p.brand + "</b><span>" + p.kind + ", " + n + " emails</span></a>";
  }).join("") + "</div>";
}
document.querySelectorAll("[data-mail]").forEach(function (a) {
  /* on phones open the mail app, on computers open Gmail */
  if (window.matchMedia("(pointer: coarse)").matches) { a.href = a.dataset.app; a.removeAttribute("target"); }
});
if ($("#copy")) $("#copy").onclick = function () {
  var b = this, a = "mahasaleemi053@gmail.com";
  function ok() { b.textContent = "Copied"; }
  function manual() { var s = window.getSelection(), g = document.createRange(); g.selectNodeContents($(".addr")); s.removeAllRanges(); s.addRange(g); b.textContent = "Selected, now copy it"; }
  try { navigator.clipboard.writeText(a).then(ok, manual); } catch (e) { manual(); }
};
if ($("#path")) $("#path").innerHTML = STAGES.map(function (s) {
  return '<li><div class="mo"><h3>' + s.flow + "</h3><p>" + s.when + '</p></div><div class="mini">' + PROJECTS.filter(function (p) { return p.stage == s.id; }).map(function (p) {
    return '<a href="case.html#' + p.slug + '" style="' + tint(p) + '"><span class="pic"><img loading="lazy" src="' + img(p, 1) + '" alt=""></span><b>' + p.brand + "</b><span>" + p.kind + "</span></a>";
  }).join("") + "</div></li>";
}).join("");
if ($("#stages")) {
  $("#jump").innerHTML = STAGES.map(function (s) { return '<a href="#' + s.id + '">' + s.flow + "</a>"; }).join("");
  $("#stages").innerHTML = STAGES.map(function (s) {
      return '<section class="wrap group" id="' + s.id + '"><h2>' + s.flow + '</h2><p class="sub">' + s.when + "</p>" + tiles(PROJECTS.filter(function (p) { return p.stage == s.id; })) + "</section>";
    }).join("");
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: "instant" }); }
}

/* ---- one project ---- */
function project() {
  var box = $("#case"), i = PROJECTS.indexOf(find(location.hash.slice(1)));
  if (i < 0) { if (!box.innerHTML) location.replace("work.html"); return; }
  var p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length], E = p.emails;
  document.title = p.brand + ", " + p.kind + " | Maha Saleemi";
  box.innerHTML = '<section class="top" style="' + tint(p) + '"><div class="wrap"><h1>' + p.kind + "</h1><p>" + p.brand + ", " + E.length + " emails</p></div></section>" +
    '<section class="wrap idea"><div><h2>The problem</h2><p>' + p.challenge + "</p></div><div><h2>My idea</h2><p>" + p.approach + "</p></div>" +
    (p.did ? '<div class="did"><h2>What I did</h2><ul>' + p.did.map(function (d) { return "<li>" + d + "</li>"; }).join("") + "</ul></div>" : "") + "</section>" +
    '<section class="wrap flowhead"><h2>The emails, in order</h2><p class="sub">Click any email to read it full size.</p></section>' +
    '<section class="line wrap" style="--n:' + E.length + '" tabindex="0" aria-label="The emails in order">' + E.map(function (e, k) {
      return '<article class="' + (e[4] ? "alt" : "") + '"><p class="when">' + (e[4] ? e[4] + (e[0] && e[4] != "When they subscribe" && e[4].charAt(0) != "“" ? ", " + e[0] : "") : e[0] || "Email " + (k + 1)) + "</p><h3>" + e[1] + "</h3><p>" + e[2] + '</p><button type="button" aria-label="Open ' + e[1] + ' full size"><img src="' + img(p, e[3] || k + 1) + '" alt="' + p.brand + " email: " + e[1] + '"></button></article>';
    }).join("") + "</section>" +
    '<section class="wrap mapsec"><h2>The flow map</h2><p class="sub">Who gets each email, when it sends, and how people leave.</p>' + mapHTML(p.slug, "Flow map for " + p.brand + ", showing the timing, checks and exits between the emails listed above") + "</section>" +
    '<div class="wrap note">' + (p.client ? "" : "Concept project for an invented brand, made to show how I plan and design email.") + "</div>" +
    '<a class="next" href="case.html#' + next.slug + '" style="' + tint(next) + '"><span class="wrap">Next: ' + next.kind + ", " + next.brand + '</span></a><dialog id="big"><button type="button" class="btn">Close</button><img alt=""></dialog>';
  var d = $("#big");
  document.querySelectorAll(".line button").forEach(function (b) {
    b.onclick = function () { var s = b.querySelector("img"), t = d.querySelector("img"); t.src = s.src; t.alt = s.alt; d.showModal(); d.scrollTop = 0; };
  });
  d.onclick = function (e) { if (e.target.tagName != "IMG") d.close(); };
}
if ($("#case")) {
  project();
  window.addEventListener("hashchange", function () { if (find(location.hash.slice(1))) { project(); window.scrollTo({ top: 0, behavior: "instant" }); } });
}

/* ---- flow maps (pictures, see maps.js) ---- */
function mapHTML(name, alt) {
  var d = MAPS[name]; if (!d) return "";
  return '<div class="mapbox"><picture><source media="(max-width:700px)" srcset="maps/' + name + '-m.webp" width="' + d[2] + '" height="' + d[3] + '"><img src="maps/' + name + '.webp" width="' + d[0] + '" height="' + d[1] + '" alt="' + alt + '" draggable="false"></picture><button type="button" class="btn showmap" aria-expanded="false">Show the whole map</button></div>';
}
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest(".showmap"); if (!b) return;
  var box = b.parentNode, open = box.classList.toggle("open");
  b.textContent = open ? "Show less" : "Show the whole map"; b.setAttribute("aria-expanded", open);
  if (!open) box.scrollIntoView({ block: "start" });
});
["contextmenu", "dragstart"].forEach(function (ev) {
  document.addEventListener(ev, function (e) { if (e.target.closest && e.target.closest(".mapbox")) e.preventDefault(); });
});
function tabs(bar, out, list) {
  function show(i) {
    $(bar).querySelectorAll("button").forEach(function (b, k) { b.setAttribute("aria-pressed", k == i); });
    var x = list[i];
    $(out).innerHTML = '<p class="mapnote">' + x.note + "</p>" + mapHTML(x.map, x.alt);
  }
  $(bar).innerHTML = list.map(function (x) { return '<button type="button">' + x.tab + "</button>"; }).join("");
  $(bar).querySelectorAll("button").forEach(function (b, i) { b.onclick = function () { show(i); }; });
  show(0);
}
if ($("#mtabs")) {
  tabs("#mtabs", "#mmap", STAGES.map(function (s) {
    var p = find(s.example);
    return { tab: { low: "Replenishment flow", news: "Product launch campaign" }[s.id] || s.flow, map: p.slug, alt: "Flow map for " + p.brand, note: s.when + ' <a href="case.html#' + p.slug + '">See the emails</a>' };
  }));
  tabs("#atabs", "#amap", ADVANCED);
}
