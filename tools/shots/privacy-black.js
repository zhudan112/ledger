/* 隐私账本：黑箱模式界面（视觉回归）
   注意：真的走一遍 PBKDF2 设密码在无头里跑不完 —— --virtual-time-budget 会把时钟快进，
   后台的 crypto 结果回不来。所以截图走 ZD_PRIVACY.visualEnter()（只摆界面、不碰密钥），
   真加解密的往返验证见 CHANGELOG / 手工流程。 */
setTimeout(function(){
  var ok = document.getElementById('onboardOk');
  if (ok && ok.offsetParent) ok.click();
  document.documentElement.dataset.motion = 'off';
  window.__ZD_VISUAL = true;
  /* 无头会快进几十秒虚拟时间，关掉自动退出，不然截图前就被踢回主账本了 */
  try { window.ZD_PRIVACY.config().idle = 0; } catch (e) {}
  try { window.ZD_PRIVACY.visualEnter(); } catch (e) {}
  setTimeout(function(){
    var st = document.createElement('style');
    st.textContent = '.zp-exit,.zp-flag{animation:none!important;opacity:1!important}';
    document.head.appendChild(st);
    try {
      (document.getAnimations ? document.getAnimations() : []).forEach(function(a){ try { a.finish(); } catch (e) {} });
    } catch (e) {}
  }, 300);
}, 700);
