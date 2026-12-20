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
        if(on){addX();var oc=s.querySelector('.sh-card');if(oc)oc.remove();s.scrollTop=0;try{history.pushState({mgSheet:p[0]},'');pushed=true;}catch(e){}}
        else if(pushed){pushed=false;try{if(history.state&&history.state.mgSheet===p[0])history.back();}catch(e){}}
      }).observe(s,{attributes:true,attributeFilter:['class']});
      window.addEventListener('popstate',function(){if(open){pushed=false;hide();}});
      document.addEventListener('keydown',function(e){if(e.key==='Escape'&&open)hide();});
    });
  }
  /* הזמנים של העיר שנבחרה, בתוך החלון */
  window.mgShabbatCard=function(o){
    var s=document.getElementById('sh-sheet');if(!s||!s.classList.contains('on'))return;
    var E=document.documentElement.lang==='en',c=s.querySelector('.sh-card');
    if(!c){c=document.createElement('div');c.className='sh-card';c.setAttribute('aria-live','polite');var t=s.querySelector('.sh-t');t.parentNode.insertBefore(c,t.nextSibling);}
    function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e;}
    c.textContent='';
    if(o.loading)c.appendChild(el('p','',E?'Loading times…':'טוען את הזמנים…'));
    else if(o.fail)c.appendChild(el('p','',E?'Couldn’t load the times. Please choose the city again.':'לא הצלחנו לטעון את הזמנים. נסו לבחור שוב את העיר.'));
    else{
      c.appendChild(el('div','sh-city',o.city));
      var m=/^(\d+)-(\d+)-(\d+)/.exec(o.d||''),sub=[];if(m)sub.push(E?new Date(+m[1],m[2]-1,+m[3]).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}):new Date(+m[1],m[2]-1,+m[3]).toLocaleDateString('he-IL',{weekday:'long'})+', '+(+m[3])+'.'+(+m[2]));if(o.p)sub.push(o.p);
      if(sub.length)c.appendChild(el('div','sh-sub',sub.join(' · ')));
      var r=el('div','sh-row');[[E?'Shabbat begins':'כניסת שבת',o.a],[E?'Shabbat ends':'יציאת שבת',o.b]].forEach(function(x){if(!x[1])return;var d=el('div');d.appendChild(el('small','',x[0]));d.appendChild(el('b','',x[1]));r.appendChild(d);});c.appendChild(r);
      var k=el('span','sh-ok',E?'Done':'תודה, סגירה');k.setAttribute('role','button');k.tabIndex=0;k.onclick=function(e){e.stopPropagation();s.classList.remove('on');document.getElementById('sh-bg').classList.remove('on');};k.onkeydown=function(e){if(e.key==='Enter')k.onclick(e);};c.appendChild(k);
    }
    s.scrollTop=0;
  };
  var css=document.createElement('style');
  css.textContent='.sh-x{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:center;width:40px;height:40px;margin-bottom:-40px;margin-inline-start:auto;border-radius:50%;background:#14304e;border:1px solid rgba(232,196,104,.4);color:#E8C468;font-size:1.4rem;line-height:1;cursor:pointer}'
   +'.sh-card{margin:14px 0 10px;padding:18px 16px;border-radius:18px;text-align:center;background:rgba(232,196,104,.1);border:1px solid rgba(232,196,104,.5);color:#F4F1EA}.sh-card p{margin:6px 0}.sh-city{font-size:1.45rem;font-weight:700;color:#F0D894}.sh-sub{font-size:.9rem;color:#B9C4D2;margin-top:2px}.sh-row{display:flex;justify-content:center;gap:34px;margin:14px 0 16px}.sh-row small{display:block;font-size:.85rem;color:#B9C4D2}.sh-row b{font-size:1.75rem;font-weight:700;color:#fff;white-space:nowrap}.sh-ok{display:inline-block;padding:11px 30px;border-radius:999px;background:linear-gradient(135deg,#F3DFA6,#D9B566);color:#0A1430;font-weight:700;cursor:pointer}';
  document.head.appendChild(css);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
