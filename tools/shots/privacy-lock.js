/* 隐私账本：解锁面板（长按小眼睛后的 6 位小键盘） */
setTimeout(function(){
  var ok = document.getElementById('onboardOk');
  if (ok && ok.offsetParent) ok.click();
  document.documentElement.dataset.motion = 'off';
  try { window.ZD_PRIVACY && window.ZD_PRIVACY.openAuthFlow(); } catch (e) {}
  setTimeout(function(){
    /* 面板用的是 CSS keyframes 入场，无头会冻在 0%，这里直接按住 */
    var st = document.createElement('style');
    st.textContent = '.zp-auth,.zp-auth-card{animation:none!important;opacity:1!important}';
    document.head.appendChild(st);
    try {
      (document.getAnimations ? document.getAnimations() : []).forEach(function(a){ try { a.finish(); } catch (e) {} });
    } catch (e) {}
  }, 300);
}, 700);
