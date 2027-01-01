/* 账本改名：走应用内表单弹窗（v67 起不再是原生 prompt） */
setTimeout(function(){
  var ok = document.getElementById('onboardOk');
  if (ok && ok.offsetParent) ok.click();
  document.documentElement.dataset.motion = 'off';
  try { window.switchTab && window.switchTab('me'); } catch (e) {}
  setTimeout(function(){
    var b = document.getElementById('openBooks');
    if (b) b.click();
    setTimeout(function(){
      var r = document.querySelector('#bookList [data-rename]');
      if (r) r.click();
      setTimeout(function(){
        /* 弹窗是 CSS keyframes 入场，无头会冻在 0% */
        var st = document.createElement('style');
        st.textContent = '.modal,.zf-modal,.modal-mask{animation:none!important;opacity:1!important}';
        document.head.appendChild(st);
        try {
          (document.getAnimations ? document.getAnimations() : []).forEach(function(a){ try { a.finish(); } catch (e) {} });
        } catch (e) {}
      }, 260);
    }, 260);
  }, 320);
}, 700);
