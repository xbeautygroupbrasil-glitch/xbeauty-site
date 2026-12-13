/* Pop-up "Blindagem X" (antes era "Siga no Instagram"). Botão leva direto ao WhatsApp.
   Aparece uma vez, poucos segundos depois que a pessoa entra no site.
   Se ela fechar ou clicar em seguir, só volta a aparecer depois de 30 dias (localStorage xb_insta). */
(function () {
  "use strict";
  var CFG = window.XBEAUTY || {};
  var WA = CFG.whatsapp || "5511973215736";
  var TEXTO = "Olá! Vi no site sobre a Blindagem X e quero saber como proteger meu salão contra autuações.";
  var CHAVE = "xb_blindagem", DIAS = 30, ESPERA = 2000;
  if (/politica-de-privacidade|blindagem-x/.test(location.pathname)) return;

  function visto() { try { var t = +localStorage.getItem(CHAVE); return t && Date.now() - t < DIAS * 864e5; } catch (e) { return false; } }
  function marca() { try { localStorage.setItem(CHAVE, String(Date.now())); } catch (e) {} }
  if (visto()) return;

  var ico = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6z"/><path d="M8.6 12.2l2.4 2.4 4.4-4.6"/></svg>';
  var icoWa = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2.2a9.7 9.7 0 0 0-8.3 14.8L2.3 21.8l4.9-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3z"/></svg>';
  var box = null, ultimoFoco = null;

  function monta() {
    box = document.createElement("div");
    box.className = "ig-pop";
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-labelledby", "ig-pop-titulo");
    box.innerHTML =
      '<div class="ig-pop-fundo" data-ig-fecha></div>' +
      '<div class="ig-pop-card">' +
        '<button type="button" class="ig-pop-x" data-ig-fecha aria-label="Fechar">×</button>' +
        '<div class="ig-pop-topo"><span class="ig-pop-ico">' + ico + '</span></div>' +
        '<img class="ig-pop-logo" src="img/logo-cor.png" alt="XBEAUTY" width="900" height="724" />' +
        '<span class="ig-pop-alerta">Atenção, dono de salão</span>' +
        '<h2 id="ig-pop-titulo">Seu salão está protegido contra autuações?</h2>' +
        '<p>Muitos salões e barbearias estão sendo notificados pelo Ministério do Trabalho e autuados porque o contrato com cabeleireiros, manicures, esteticistas e barbeiros não está dentro das regras da lei.</p>' +
        '<p>Com a <strong>Blindagem X</strong>, a XBEAUTY deixa sua relação com os profissionais parceiros correta e documentada, antes que a fiscalização bata na sua porta.</p>' +
        '<a class="ig-pop-seguir" target="_blank" rel="noopener">' + icoWa + '<span>Quero blindar meu salão</span></a>' +
        '<button type="button" class="ig-pop-depois" data-ig-fecha>Agora não</button>' +
      '</div>';
    box.querySelector(".ig-pop-seguir").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(TEXTO);
    document.body.appendChild(box);
    box.addEventListener("click", function (e) {
      if (e.target.closest("[data-ig-fecha]")) { fecha(); window.xbTrack && window.xbTrack("blindagem_popup", { acao: "fechou" }); }
      else if (e.target.closest(".ig-pop-seguir")) { marca(); window.xbTrack && window.xbTrack("blindagem_popup", { acao: "whatsapp" }); setTimeout(fecha, 300); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("aberto")) fecha(); });
  }
  function abre() {
    if (visto()) return;
    // não briga com a janela de pedido, o menu ou a Carla aberta
    if (document.querySelector(".modal.open, .menu-overlay.open, #wz-card.aberto")) { setTimeout(abre, 4000); return; }
    if (!box) monta();
    ultimoFoco = document.activeElement;
    box.classList.add("aberto"); document.documentElement.classList.add("ig-pop-on");
    marca();
    setTimeout(function () { var s = box.querySelector(".ig-pop-seguir"); s && s.focus(); }, 50);
    window.xbTrack && window.xbTrack("blindagem_popup", { acao: "mostrou" });
  }
  function fecha() {
    if (!box) return;
    box.classList.remove("aberto"); document.documentElement.classList.remove("ig-pop-on");
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  window.xbInstaAberto = function () { return !!(box && box.classList.contains("aberto")); };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(abre, ESPERA); });
  else setTimeout(abre, ESPERA);
})();
