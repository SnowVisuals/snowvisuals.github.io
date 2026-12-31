// Цель Яндекс.Метрики «download_launcher»: клик по ссылке на скачивание exe.
(function () {
  document.addEventListener(
    "click",
    function (event) {
      var target = event.target;
      var link = target && target.closest ? target.closest('a[href*="/releases/download/"]') : null;
      if (!link) return;
      if (typeof window.ym === "function") {
        window.ym(116567627, "reachGoal", "download_launcher");
      }
    },
    true
  );
})();
