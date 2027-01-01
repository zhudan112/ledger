/* 设置页（我的 → 外观与皮肤）：三组折叠全展开 + 滚到「外观微调」那一块 */
setTimeout(function(){
  var ok = document.getElementById('onboardOk');
  if (ok && ok.offsetParent) ok.click();
  document.documentElement.dataset.motion = 'off';
  try { window.switchTab && window.switchTab('me'); } catch (e) {}
  setTimeout(function(){
    var b = document.getElementById('openAppearance');
    if (b) b.click();
    setTimeout(function(){
      [].slice.call(document.querySelectorAll('#subAppearance .set-head')).forEach(function(h){ h.click(); });
      setTimeout(function(){
        var p = document.getElementById('prefCard');
        if (p) { try { p.scrollIntoView({block:'start'}); } catch (e) {} }
        setTimeout(function(){
          try {
            (document.getAnimations ? document.getAnimations() : []).forEach(function(a){ try { a.finish(); } catch (e) {} });
          } catch (e) {}
        }, 260);
      }, 420);
    }, 300);
  }, 320);
}, 700);
