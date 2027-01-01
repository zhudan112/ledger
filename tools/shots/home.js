/* 首页基线：关掉入场动效，把已排队的动画推到终点，避免无头里冻在 0% */
setTimeout(function(){
  var ok = document.getElementById('onboardOk');
  if (ok && ok.offsetParent) ok.click();
  document.documentElement.dataset.motion = 'off';
  try {
    (document.getAnimations ? document.getAnimations() : []).forEach(function(a){ try { a.finish(); } catch (e) {} });
  } catch (e) {}
}, 700);
