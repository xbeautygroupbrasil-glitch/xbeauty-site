/* Página "Todos os depoimentos": monta um cartão por vídeo do config.js (depoimentosInstagram). */
(function () {
  "use strict";
  var CFG = window.XBEAUTY || {};
  var lista = (CFG.depoimentosInstagram || []).filter(function (d) { return d && /^[\w-]+$/.test(d.post || ""); });
  var grade = document.getElementById("dp-grade");
  if (!grade) return;
  lista.forEach(function (d, i) {
    var url = "https://www.instagram.com/p/" + d.post + "/";
    var card = document.createElement("article");
    card.className = "ig-card dp-card";
    card.setAttribute("aria-label", "Depoimento " + (i + 1) + " de " + lista.length);
    card.innerHTML = '<blockquote class="instagram-media" data-instgrm-permalink="' + url + '?utm_source=ig_embed" data-instgrm-version="14">' +
      '<a href="' + url + '" target="_blank" rel="noopener noreferrer" class="flex aspect-[4/5] items-center justify-center bg-coal p-6 text-center text-sm font-bold uppercase tracking-wider text-white">▶ Assistir depoimento no Instagram</a></blockquote>' +
      '<p class="ig-resumo"></p>';
    card.querySelector(".ig-resumo").textContent = d.resumo || "";
    if (!d.resumo) card.querySelector(".ig-resumo").remove();
    grade.appendChild(card);
  });
  if (!lista.length) { grade.innerHTML = '<p class="text-center text-zinc-600">Em breve novos depoimentos.</p>'; return; }
  var s = document.createElement("script"); s.async = true; s.src = "https://www.instagram.com/embed.js";
  s.onload = function () { if (window.instgrm) window.instgrm.Embeds.process(); };
  document.body.appendChild(s);
})();
