/* חלונות שנפתחים מלמטה (זמני שבת, קהילה): כפתור סגירה, ו"אחורה" סוגר את החלון במקום לצאת מהעמוד */
(function(){
  function init(){
    [['sh-sheet','sh-bg'],['cm-sheet','cm-bg']].forEach(function(p){
      var s=document.getElementById(p[0]),bg=document.getElementById(p[1]);if(!s||!bg)return;
      var open=false,pushed=false;
      function hide(){s.classList.remove('on');bg.classList.remove('on');}
      function addX(){if(p[0]!=='sh-sheet'||s.querySelector('.sh-x'))return;
        var x=document.createElement('span');x.className='sh-x';x.setAttribute('role','button');x.tabIndex=0;x.textContent='×';
        x.setAttribute('aria-label',document.documentElement.lang==='en'?'Close':'סגירה');
        x.onclick=function(e){e.stopPropagation();hide();};x.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();hide();}};
        s.insertBefore(x,s.firstChild);}
      new MutationObserver(function(){
        var on=s.classList.contains('on');if(on===open)return;open=on;
        if(on){addX();s.scrollTop=0;try{history.pushState({mgSheet:p[0]},'');pushed=true;}catch(e){}}
        else if(pushed){pushed=false;try{if(history.state&&history.state.mgSheet===p[0])history.back();}catch(e){}}
      }).observe(s,{attributes:true,attributeFilter:['class']});
      window.addEventListener('popstate',function(){if(open){pushed=false;hide();}});
      document.addEventListener('keydown',function(e){if(e.key==='Escape'&&open)hide();});
    });
  }
  var css=document.createElement('style');
  css.textContent='.sh-x{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:center;width:40px;height:40px;margin-bottom:-40px;margin-inline-start:auto;border-radius:50%;background:#14304e;border:1px solid rgba(232,196,104,.4);color:#E8C468;font-size:1.4rem;line-height:1;cursor:pointer}';
  document.head.appendChild(css);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
