// 右下角「放鬆一下」按鈕：點了才載入遊戲，關閉即移除（停止動畫與聲音）
(function () {
  var btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "⛵ 放鬆一下";
  btn.style.cssText = "position:fixed;right:20px;bottom:20px;z-index:9998;padding:12px 18px;border:0;border-radius:999px;" +
    "background:#0284c7;color:#fff;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 6px 18px rgba(2,132,199,.4)";

  var overlay = null;
  function close() {
    if (!overlay) return;
    overlay.remove(); overlay = null;
    document.body.style.overflow = "";
    btn.focus();
  }
  function open() {
    overlay = document.createElement("div");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "放鬆小遊戲");
    overlay.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(8,47,73,.7);display:flex;" +
      "flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px";
    var x = document.createElement("button");
    x.type = "button";
    x.textContent = "✕ 回到戰情室";
    x.style.cssText = "border:0;border-radius:999px;padding:8px 16px;background:#fff;color:#075985;font-weight:700;cursor:pointer";
    x.onclick = close;
    var frame = document.createElement("iframe");
    frame.src = "boat-game.html?v=15";
    frame.allow = "autoplay";
    frame.title = "悠航時光";
    frame.style.cssText = "border:0;border-radius:16px;width:min(100%,480px,calc((100vh - 80px)*2/3));aspect-ratio:2/3";
    overlay.appendChild(x);
    overlay.appendChild(frame);
    overlay.onclick = function (e) { if (e.target === overlay) close(); };
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    x.focus();
  }

  btn.onclick = open;
  addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  addEventListener("message", function (e) {
    if (overlay && e.data === "boat-game-close" && e.source === overlay.querySelector("iframe").contentWindow) close();
  });
  document.body.appendChild(btn);
})();
