// Fits embedded kpimath.com calculators to their content. Reads nothing from the page and sends nothing.
(function () {
  if (window.kpimathEmbed) return;
  window.kpimathEmbed = true;
  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://kpimath.com' || !e.data || e.data.type !== 'kpimath:height') return;
    var height = Number(e.data.height);
    if (!(height > 100 && height < 10000)) return;
    var frames = document.getElementsByTagName('iframe');
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === e.source) frames[i].style.height = height + 'px';
    }
  });
})();
