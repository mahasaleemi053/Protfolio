function $(s) { return document.querySelector(s); }
function img(p, n) { return "" + p.slug + "-" + n + "." + (p.ext || "webp"); }
var SIZES = {"alderday-1":[492,2587],"alderday-2":[491,2345],"alderday-3":[492,2233],"alderday-4":[491,2245],"alderday-5":[492,2182],"bloomtint-1":[599,2960],"bloomtint-2":[598,2401],"bloomtint-3":[598,2576],"brindlow-1":[618,2896],"brindlow-2":[618,2718],"brindlow-3":[618,2799],"brindlow-4":[618,2818],"ember-1":[463,3561],"ember-2":[463,2835],"ember-3":[463,2881],"ember-4":[463,2860],"fennmere-1":[618,3048],"fennmere-2":[618,3167],"fennmere-3":[618,3207],"fennmere-4":[618,2970],"fernlo-1":[618,3048],"fernlo-2":[618,3272],"fernlo-3":[618,3056],"fernlo-4":[618,3015],"gramme-1":[640,2519],"gramme-2":[640,2239],"gramme-3":[640,2767],"gramme-4":[640,1847],"halvane-1":[618,3117],"halvane-2":[618,3011],"halvane-3":[618,3281],"halvane-4":[618,3033],"hedgeling-1":[618,2324],"hedgeling-2":[618,1899],"hedgeling-3":[618,1507],"hedgeling-4":[618,1403],"hushberry-1":[640,1417],"hushberry-2":[640,2713],"hushberry-3":[640,1439],"huskaby-1":[640,2643],"huskaby-2":[640,2645],"huskaby-3":[640,1879],"linnory-1":[640,1653],"linnory-2":[640,3648],"linnory-3":[640,1021],"lumen-d-1":[600,2494],"lumen-d-2":[600,2331],"lumen-d-3":[600,1919],"lumen-d-4":[600,1611],"lumen-d-5":[600,1617],"marlow-post-1":[600,1361],"marlow-post-2":[600,1265],"marlow-post-3":[600,1234],"marlow-post-4":[600,1132],"marlow-post-5":[600,1759],"marlow-welcome-1":[600,1367],"marlow-welcome-2":[600,1553],"marlow-welcome-3":[600,1696],"marlow-welcome-4":[600,1367],"nerrin-1":[618,2767],"nerrin-2":[618,2904],"nerrin-3":[618,2648],"nerrin-4":[618,2515],"oomphly-1":[618,679],"oomphly-2":[618,1298],"oomphly-3":[618,2370],"oomphly-4":[618,1507],"oomphly-5":[618,849],"oomphly-6":[618,1220],"oomphly-7":[618,698],"oskel-1":[618,2008],"oskel-2":[618,2383],"oskel-3":[618,2360],"oskel-4":[618,2243],"ostrelle-1":[618,3039],"ostrelle-2":[618,3231],"ostrelle-3":[618,3231],"ostrelle-4":[618,3192],"plodd-1":[618,2919],"plodd-2":[618,3122],"plodd-3":[618,2954],"plodd-4":[618,2966],"repworth-1":[618,1055],"repworth-2":[618,3558],"repworth-3":[618,605],"repworth-4":[618,875],"repworth-5":[618,1795],"repworth-6":[618,1964],"rillby-1":[618,3480],"rillby-2":[618,3800],"rillby-3":[618,2963],"rillby-4":[618,2840],"softland-1":[602,2379],"softland-2":[602,3373],"softland-3":[602,2438],"softland-4":[602,2328],"sprigley-1":[492,1239],"sprigley-2":[491,1397],"sprigley-3":[492,1240],"sprigley-4":[491,659],"sprigley-5":[492,1775],"swelt-1":[618,2804],"swelt-2":[618,2750],"swelt-3":[618,2807],"swelt-4":[618,2930],"tamsel-1":[618,3027],"tamsel-2":[618,3095],"tamsel-3":[618,3135],"tamsel-4":[618,3075],"tangrell-1":[618,2332],"tangrell-2":[618,2177],"tangrell-3":[618,3083],"tangrell-4":[618,1815],"tarnfell-1":[618,2973],"tarnfell-2":[618,3335],"tarnfell-3":[618,3018],"tarnfell-4":[618,3149],"tidewell-1":[600,3041],"tidewell-2":[600,2847],"tidewell-3":[600,3015],"tidewell-4":[600,2715],"vellorne-1":[618,2935],"vellorne-2":[618,3058],"vellorne-3":[618,3119],"vellorne-4":[618,3142],"vesper-1":[390,3566],"vesper-2":[390,3071],"vesper-3":[390,2513],"vesper-4":[390,1890],"yowl-1":[401,939],"yowl-2":[402,1171],"yowl-3":[401,1591],"yowl-4":[401,2002],"yowl-5":[401,2481],"yowl-6":[400,743]};
function size(p, n) { var d = SIZES[p.slug + "-" + n]; return d ? 'width="' + d[0] + '" height="' + d[1] + '" ' : ""; }
function find(slug) { return PROJECTS.filter(function (p) { return p.slug == slug; })[0]; }
function tint(p) { return "--c:" + p.color + ";--t:" + p.text; }

/* load each picture only when it is about to be seen */
var seen = "IntersectionObserver" in window ? new IntersectionObserver(function (list) {
  list.forEach(function (x) { if (x.isIntersecting) { load(x.target);
      var row = x.target.closest(".mini,.line"), next = row && row.querySelector("img[data-src]");
      if (next && next.getBoundingClientRect().left < innerWidth * 2.5) load(next); } });
}, { rootMargin: "350px 200px" }) : null;
function load(i) { if (!i.dataset.src) return; if (seen) seen.unobserve(i); i.src = i.dataset.src; i.removeAttribute("data-src"); }
function watch() { document.querySelectorAll("img[data-src]").forEach(function (i) { seen ? seen.observe(i) : load(i); }); }
function tiles(list) {
  return '<div class="grid r' + (list.length % 3) + '">' + list.map(function (p) {
    var n = p.emails.length;
    return '<a href="case.html#' + p.slug + '" style="' + tint(p) + '"><span class="tile">' + [1, 2, 3].slice(0, Math.min(3, n)).map(function (k) { return '<img data-src="' + "s-" + img(p, k) + '" alt="">'; }).join("") + "</span><b>" + p.brand + "</b><span>" + p.kind + ', <span class="nb">' + n + " emails</span></span></a>";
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
    return '<a href="case.html#' + p.slug + '" style="' + tint(p) + '"><span class="pic"><img data-src="h-' + p.slug + '.webp" alt=""></span><b>' + p.brand + "</b><span" + (p.kind == s.flow || (s.id == "news" && p.kind == "Product launch campaign") ? ' class="same"' : "") + ">" + p.kind + "</span></a>";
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
  box.innerHTML = '<section class="top" style="' + tint(p) + '"><div class="wrap"><h1>' + p.kind.replace("Post-purchase", '<span class="nb">Post-purchase</span>') + "</h1><p>" + p.brand + ", " + E.length + " emails</p></div></section>" +
    '<section class="wrap idea"><div><h2>The problem</h2><p>' + p.challenge + "</p></div><div><h2>My idea</h2><p>" + p.approach + "</p></div>" +
    (p.did ? '<div class="did"><h2>What I did</h2><ul>' + p.did.map(function (d) { return "<li>" + d + "</li>"; }).join("") + "</ul></div>" : "") + "</section>" +
    '<section class="wrap flowhead"><h2>The emails, in order</h2><p class="sub">Open any email to read it full size.</p></section>' +
    '<section class="line wrap" style="--n:' + E.length + '" tabindex="0" aria-label="The emails in order">' + E.map(function (e, k) {
      return '<article class="' + (e[4] ? "alt" : "") + '"><p class="when">' + (e[4] ? e[4] + (e[0] && e[4] != "When they subscribe" && e[4].charAt(0) != "“" ? ", " + e[0] : "") : e[0] || "Email " + (k + 1)) + "</p><h3>" + e[1] + "</h3><p>" + e[2] + '</p><button type="button" aria-label="Open ' + e[1] + ' full size"><img ' + size(p, e[3] || k + 1) + 'data-src="' + img(p, e[3] || k + 1) + '" alt="' + p.brand + " email: " + e[1] + '"></button></article>';
    }).join("") + "</section>" +
    '<section class="wrap mapsec"><h2>The flow map</h2><p class="sub">Who gets each email, when it sends, and how people leave.</p>' + mapHTML(p.slug, "Flow map for " + p.brand + ", showing the timing, checks and exits between the emails listed above") + "</section>" +
    '<div class="wrap note">' + (p.client ? "" : "Concept project for an invented brand, made to show how I plan and design email.") + "</div>" +
    '<a class="next" href="case.html#' + next.slug + '" style="' + tint(next) + '"><span class="wrap">Next: ' + next.kind + ", " + next.brand + '</span></a><dialog id="big"><div class="bar"><button type="button" class="btn">Close</button><span></span><button type="button" class="btn nx">Next email</button></div><img alt=""></dialog>';
  var d = $("#big"), pics = [].slice.call(document.querySelectorAll(".line button img")), at = 0;
  function open(k) {
    var i = pics[k], t = d.querySelector("img"); at = k;
    t.src = i.dataset.src || i.src; t.alt = i.alt;
    d.querySelector(".bar span").textContent = (k + 1) + " of " + pics.length;
    d.querySelector(".nx").style.visibility = k < pics.length - 1 ? "" : "hidden";
    if (!d.open) d.showModal(); d.scrollTop = 0;
  }
  document.querySelectorAll(".line button").forEach(function (b, k) { b.onclick = function () { open(k); }; });
  watch();
  d.onclick = function (e) {
    if (e.target.closest(".nx")) open(at + 1); else if (e.target.tagName != "IMG" && !(e.target.closest(".bar") && e.target.tagName != "BUTTON")) d.close();
  };
}
if ($("#case")) {
  project();
  window.addEventListener("hashchange", function () { if (find(location.hash.slice(1))) { project(); window.scrollTo({ top: 0, behavior: "instant" }); } });
}

/* ---- flow maps (pictures, see maps.js) ---- */
function mapHTML(name, alt) {
  var d = MAPS[name]; if (!d) return "";
  return '<div class="mapbox"><picture><source media="(max-width:700px)" srcset="' + name + '-m.webp" width="' + d[2] + '" height="' + d[3] + '"><img src="' + name + '.webp" width="' + d[0] + '" height="' + d[1] + '" alt="' + alt + '" draggable="false" loading="lazy"></picture><button type="button" class="btn showmap" aria-expanded="false">Show the whole map</button></div>';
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
    return { tab: { low: "Replenishment flow", news: "Product launch campaign" }[s.id] || s.flow, map: p.slug, alt: "Flow map for " + p.brand, note: s.when + ' <a href="case.html#' + p.slug + '" class="nb">See the emails</a>' };
  }));
  tabs("#atabs", "#amap", ADVANCED);
}
watch();
window.addEventListener("beforeprint", function () { document.querySelectorAll("img[data-src]").forEach(load); });

var menu = $(".menu");
if (menu) {
  var top_ = $("header"), flip = function (on) { top_.classList.toggle("on", on); menu.setAttribute("aria-expanded", on); menu.textContent = on ? "Close" : "Menu"; };
  menu.onclick = function () { flip(!top_.classList.contains("on")); };
  document.addEventListener("click", function (e) { if (!top_.contains(e.target)) flip(false); });
  document.addEventListener("keydown", function (e) { if (e.key == "Escape") flip(false); });
  window.addEventListener("pageshow", function () { flip(false); });
}
