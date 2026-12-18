/* שאלה לפני שם: אפשר לשאול את משה מיד, והשם והמגדר נשאלים אחרי התשובה הראשונה (רשות).
   משמש גם את app.html וגם את דף הבית. עם ?new=1 בכתובת אפשר לבדוק כמשתמש חדש. */
(function(){
  var TEST=/[?&]new=1\b/.test(location.search);
  window.MG_GUEST=true; /* פעיל לכולם מ-18.12.2026. לביטול: להחליף ל-TEST */
  if(TEST){ /* בדיקה כמשתמש חדש, בלי לגעת בפרטים השמורים במכשיר */
    var tid='mg-'+Date.now()+'-'+Math.random().toString(36).slice(2);
    document.addEventListener('DOMContentLoaded',function(){window.getMekarevUserId=function(){return tid;};});
  }
  function en(){return document.documentElement.lang==='en';}
  var Q={he:['למה יש סבל בעולם?','מה הטעם לכל זה?','איך סולחים למי שפגע בי?'],en:['Why is there suffering?','What is the meaning of it all?','How do I forgive someone who hurt me?']};
  var css=document.createElement('style');
  css.textContent='.mgq{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px;padding:0 8px}.mgq button,.mgn button{font:inherit;cursor:pointer;border-radius:999px;border:1px solid rgba(232,196,104,.5);background:rgba(232,196,104,.08);color:#F0D894;padding:10px 15px;font-size:.92rem;font-weight:500}'
   +'.mgn{margin:6px 8px 16px;padding:16px;border-radius:18px;border:1px solid rgba(232,196,104,.35);background:rgba(20,44,74,.75);color:#F4F1EA;text-align:start}.mgn b{display:block;font-size:1rem;margin-bottom:10px}.mgn input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:12px 14px;border-radius:12px;border:1px solid rgba(232,196,104,.35);background:rgba(8,20,31,.6);color:#F4F1EA;margin-bottom:10px}'
   +'.mgn .r{display:flex;gap:8px;margin-bottom:10px}.mgn .r button{flex:1}.mgn button.on{background:linear-gradient(135deg,#F0D894,#B8862E);color:#14223a;border-color:transparent;font-weight:700}.mgn button.s{width:100%;background:linear-gradient(135deg,#F5DC8C,#D4A843 55%,#B8862E);color:#1a1408;border:0;font-weight:700;padding:12px}.mgn button.x{width:100%;border:0;background:none;color:#A9B2BC;padding:10px 0 0;font-size:.85rem}'
   +'body.light .mgq button{color:#5a4410}body.light .mgn{background:#fffaf0;color:#1a1408}body.light .mgn input{background:#fff;color:#1a1408}body.light .mgn .r button:not(.on){color:#5a4410}';
  document.head.appendChild(css);
  /* שאלות לדוגמה, לחיצה אחת שולחת */
  window.mgGuestChips=function(box,send){
    var d=document.createElement('div');d.className='mgq';d.dir=en()?'ltr':'rtl';
    Q[en()?'en':'he'].forEach(function(q){var b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=function(){d.remove();send(q);};d.appendChild(b);});
    box.appendChild(d);
  };
  window.mgGuestHello=function(){return en()?'Hi! 👋 I\'m Moshe. You can ask me anything, in writing or out loud. What\'s on your mind?':'שלום! 👋 אני משה. אפשר לשאול אותי הכול, בכתב או בקול. מה מעסיק אתכם?';};
  /* כרטיס ההיכרות, פעם אחת בשיחה */
  var asked=false;
  window.mgAskName=function(box,save){
    if(asked||!box)return;asked=true;var E=en(),g='';
    var d=document.createElement('div');d.className='mgn';d.dir=E?'ltr':'rtl';
    d.innerHTML='<b>'+(E?'Nice to meet you! What should I call you?':'נעים להכיר! איך לקרוא לך?')+'</b><input type="text" maxlength="40" autocomplete="given-name" aria-label="'+(E?'Your name':'השם שלך')+'" placeholder="'+(E?'Your name':'השם שלך')+'"><div class="r"><button type="button" data-g="נקבה">'+(E?'Woman':'אישה')+'</button><button type="button" data-g="זכר">'+(E?'Man':'גבר')+'</button></div><button type="button" class="s">'+(E?'Save':'שמירה')+'</button><button type="button" class="x">'+(E?'Not now':'לא עכשיו')+'</button>';
    var i=d.querySelector('input');
    [].forEach.call(d.querySelectorAll('[data-g]'),function(b){b.onclick=function(){g=b.getAttribute('data-g');[].forEach.call(d.querySelectorAll('[data-g]'),function(o){o.classList.toggle('on',o===b);});};});
    d.querySelector('.x').onclick=function(){d.remove();};
    d.querySelector('.s').onclick=function(){var n=i.value.trim();if(!n){i.focus();return;}d.remove();save(n,g);};
    i.onkeydown=function(e){if(e.key==='Enter')d.querySelector('.s').click();};
    box.appendChild(d);
  };
})();
