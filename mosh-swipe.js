/* החלקה עם האצבע: חזרה לעמוד הקודם (בעברית מימין לשמאל, באנגלית משמאל לימין), ובכיוון ההפוך קדימה.
   app.html ו-community.html נותנים MG_SWIPE משלהם כדי לעבור בין המסכים. */
(function(){
  if(!('ontouchstart' in window))return;
  var sx=0,sy=0,t0=0,skip=true,ind=null;
  function rtl(){return getComputedStyle(document.documentElement).direction==='rtl'||document.documentElement.dir==='rtl';}
  function vis(e){return e&&e.offsetWidth>0&&e.offsetHeight>0&&getComputedStyle(e).visibility!=='hidden';}
  function blocked(el){
    if(document.querySelector('.modal.on,.player.on,#sh-sheet.on,#cm-sheet.on,body.dr-open,#video-popup.open,.yt-modal.on,.vpop.on'))return true;
    var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return true;
    for(;el&&el.nodeType===1&&el!==document.body;el=el.parentElement){
      if(/^(SELECT|VIDEO|IFRAME)$/.test(el.tagName)||el.type==='range')return true;
      if(el.scrollWidth>el.clientWidth+2){var o=getComputedStyle(el).overflowX;if(o==='auto'||o==='scroll')return true;}
    }
    return false;
  }
  function back(){
    var b=[].filter.call(document.querySelectorAll('button#back,button.pill,.top a.pill'),vis)[0];
    if(b){b.click();return;}
    if(document.referrer&&document.referrer.indexOf(location.origin)===0&&history.length>1){history.back();return;}
    b=[].filter.call(document.querySelectorAll('#backBtn,a.homebtn'),vis)[0];if(b)b.click();
  }
  function hint(d,on){
    if(!ind){ind=document.createElement('div');ind.setAttribute('aria-hidden','true');ind.dir='ltr';
      ind.style.cssText='position:fixed;top:50%;z-index:100002;width:46px;height:46px;margin-top:-23px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#F3DFA6,#D9B566);color:#0A1430;font:700 26px/1 sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.35);pointer-events:none;opacity:0;transition:opacity .12s';document.body.appendChild(ind);}
    ind.textContent=d>0?'‹':'›';ind.style.left=d>0?'10px':'auto';ind.style.right=d>0?'auto':'10px';ind.style.opacity=on?'1':'0';
  }
  document.addEventListener('touchstart',function(e){
    var t=e.touches[0];sx=t.clientX;sy=t.clientY;t0=Date.now();
    var native=!!(window.Android||(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.iosMic));
    /* בדפדפן רגיל, שפת המסך שייכת להחלקה של הטלפון עצמו */
    skip=e.touches.length>1||(!native&&(sx<24||sx>innerWidth-24))||blocked(e.target);
  },{passive:true});
  document.addEventListener('touchmove',function(e){
    if(skip)return;if(e.touches.length>1){skip=true;hint(1,false);return;}
    var dx=e.touches[0].clientX-sx,dy=Math.abs(e.touches[0].clientY-sy);
    if(dy>40&&dy>Math.abs(dx)){skip=true;if(ind)hint(dx,false);return;}
    var isBack=rtl()?dx<0:dx>0;
    if(isBack&&!window.MG_SWIPE)hint(dx,Math.abs(dx)>60&&Math.abs(dx)>2*dy);
  },{passive:true});
  document.addEventListener('touchend',function(e){
    if(ind)ind.style.opacity='0';if(skip)return;skip=true;
    var dx=e.changedTouches[0].clientX-sx,dy=Math.abs(e.changedTouches[0].clientY-sy);
    if(Math.abs(dx)<70||Math.abs(dx)<2*dy||Date.now()-t0>900)return;
    if(window.getSelection&&String(getSelection()))return;
    var isBack=rtl()?dx<0:dx>0;
    if(window.MG_SWIPE)window.MG_SWIPE(isBack?-1:1);
    else if(isBack)back();else history.forward();
  },{passive:true});
  document.addEventListener('touchcancel',function(){skip=true;if(ind)ind.style.opacity='0';},{passive:true});
})();
