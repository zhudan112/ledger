/* 统计页：切 tab → 等一帧 → 把动画推到底（否则折线/柱子会冻在 0%） */
setTimeout(function(){
  var ok = document.getElementById('onboardOk');
  if (ok && ok.offsetParent) ok.click();
  document.documentElement.dataset.motion = 'off';
  try { window.switchTab && window.switchTab('stats'); } catch (e) {}
  setTimeout(function(){
    try {
      (document.getAnimations ? document.getAnimations() : []).forEach(function(a){ try { a.finish(); } catch (e) {} });
    } catch (e) {}
  }, 500);
}, 700);
