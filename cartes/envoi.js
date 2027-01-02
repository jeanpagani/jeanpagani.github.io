/* Открытка — personnaliser une carte et l'envoyer.
   Lien : carte.html?pour=Любимой%20Маше&de=Иван
   - à l'ouverture : enveloppe avec le nom, bouton « Открыть » (lance le poème) ;
   - bouton « Отправить эту открытку » : formulaire Кому / От кого → partage. */
(function(){
  var q=new URLSearchParams(location.search);
  function clean(s){return (s||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,40);}
  var pour=clean(q.get('pour')), de=clean(q.get('de'));
  var css=document.createElement('style');
  css.textContent=
  '.ov-env{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,#1c1530 0%,#07060d 75%);transition:opacity .9s ease}'+
  '.ov-env.out{opacity:0;pointer-events:none}'+
  '.ov-box{text-align:center;padding:24px;max-width:420px;font-family:"Cormorant Garamond",Georgia,serif;color:#f3e7c9;animation:ovUp 1.2s ease both}'+
  '@keyframes ovUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}'+
  '.ov-seal{width:118px;height:84px;margin:0 auto 26px;position:relative;border:1.5px solid #d8b870;border-radius:4px;background:linear-gradient(160deg,#2a2140,#171225)}'+
  '.ov-seal:before{content:"";position:absolute;left:0;right:0;top:0;height:50px;background:linear-gradient(to bottom right,transparent 49.3%,#d8b870 49.3%,#d8b870 50.7%,transparent 50.7%) left/50% 100% no-repeat,linear-gradient(to bottom left,transparent 49.3%,#d8b870 49.3%,#d8b870 50.7%,transparent 50.7%) right/50% 100% no-repeat}'+
  '.ov-seal i{position:absolute;left:50%;top:34px;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#d0404f,#8e1424);box-shadow:0 2px 8px rgba(0,0,0,.5);font-style:normal;font-size:14px;line-height:30px;color:#f6d7a0}'+
  '.ov-k{font-size:15px;letter-spacing:4px;text-transform:uppercase;color:#bfa56e}'+
  '.ov-n{font-family:"Marck Script",cursive;font-size:clamp(34px,9vw,46px);color:#f0d898;margin:10px 0 4px;line-height:1.15;text-shadow:0 0 18px rgba(216,184,112,.35)}'+
  '.ov-d{font-style:italic;font-size:19px;color:#d9ccb0;min-height:1em}'+
  '.ov-b,.env-btn{display:inline-block;margin-top:28px;padding:12px 34px;border:1px solid #d8b870;border-radius:40px;background:rgba(216,184,112,.1);color:#f0d898;font-family:"Cormorant Garamond",Georgia,serif;font-size:20px;letter-spacing:1px;cursor:pointer}'+
  '.ov-b:active,.env-btn:active{background:rgba(216,184,112,.25)}'+
  '.ov-s{margin-top:14px;font-size:14px;color:#8f846f;font-style:italic}'+
  '.env-top{display:flex;justify-content:center;margin:14px auto 0;position:relative;z-index:5}'+
  '.env-top button{border:1px solid rgba(216,184,112,.6);background:rgba(216,184,112,.1);color:#f0d898;border-radius:30px;padding:10px 20px;font:600 14px/1 system-ui,-apple-system,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
  '.env-wrap{text-align:center;margin:6px auto 4px}'+
  '.env-btn{margin-top:6px;font-size:18px}'+
  '.env-m{position:fixed;inset:0;z-index:9998;display:none;align-items:center;justify-content:center;background:rgba(5,4,10,.82);padding:16px}'+
  '.env-m.on{display:flex}'+
  '.env-f{width:100%;max-width:380px;background:linear-gradient(170deg,#1d1730,#0f0c19);border:1px solid rgba(216,184,112,.5);border-radius:14px;padding:22px 20px;font-family:"Cormorant Garamond",Georgia,serif;color:#f3e7c9;position:relative}'+
  '.env-f h3{margin:0 0 4px;font-weight:500;font-size:24px;color:#f0d898;text-align:center}'+
  '.env-f p{margin:0 0 14px;text-align:center;font-style:italic;color:#bfb196;font-size:16px}'+
  '.env-f label{display:block;font-size:15px;color:#cdb98a;margin:10px 0 4px}'+
  '.env-f input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:8px;border:1px solid rgba(216,184,112,.4);background:rgba(255,255,255,.05);color:#fff;font-size:17px;font-family:inherit}'+
  '.env-f input::placeholder{color:#7d7466}'+
  '.env-x{position:absolute;right:12px;top:8px;background:none;border:0;color:#bfa56e;font-size:26px;cursor:pointer}'+
  '.env-go{display:block;width:100%;margin-top:18px;padding:12px;border:0;border-radius:40px;background:linear-gradient(90deg,#b8965a,#e8cf8e,#b8965a);color:#1a1424;font-size:19px;font-family:inherit;font-weight:600;cursor:pointer}'+
  '.env-r{display:none;margin-top:16px;text-align:center}'+
  '.env-r a,.env-r button{width:100%;box-sizing:border-box;margin-top:8px;padding:11px;border-radius:40px;border:1px solid rgba(216,184,112,.5);background:rgba(216,184,112,.08);color:#f0d898;font-size:17px;font-family:inherit;text-decoration:none;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px}'+
  '.env-r svg{flex:0 0 22px}'+
  '.env-ok{color:#9fd49a;font-size:15px;min-height:1.2em;margin-top:6px}';
  document.head.appendChild(css);
  if(pour && !document.querySelector('link[href*="Marck"]')){var fl=document.createElement('link');fl.rel='stylesheet';fl.href='/fonts/gf-f5d57225.css';document.head.appendChild(fl);}

  /* ── 1. Carte reçue : enveloppe ── */
  if(pour){
    var cn=document.getElementById('clientName');
    if(cn){cn.textContent=pour; if(de){var s=document.createElement('span');s.style.cssText='display:block;font-size:.7em;letter-spacing:1px;margin-top:8px;-webkit-text-fill-color:#f4d9a8;color:#f4d9a8;font-style:italic';s.textContent='— '+de;cn.appendChild(s);}}
    var ov=document.createElement('div'); ov.className='ov-env';
    ov.innerHTML='<div class="ov-box"><div class="ov-seal"><i>❦</i></div><div class="ov-k">Открытка со стихами</div><div class="ov-n"></div><div class="ov-d"></div><button class="ov-b" type="button">Открыть 💌</button><div class="ov-s">со звуком · стихи на французском голосом автора</div></div>';
    ov.querySelector('.ov-n').textContent=pour;
    ov.querySelector('.ov-d').textContent=de?('от: '+de):'';
    document.body.appendChild(ov);
    ov.querySelector('.ov-b').onclick=function(){
      ov.classList.add('out'); setTimeout(function(){ov.remove();},1000);
      /* Carillon à l'ouverture : enregistrement du domaine public (Wikimedia Commons, « Windchime.ogg », Stephan) */
      try{ var ch=new Audio('ouverture.mp3'); ch.volume=.7; ch.play().catch(function(){}); }catch(e){}
      setTimeout(function(){ try{ if(typeof toggleAudio==='function' && !window.isPlaying) toggleAudio(); }catch(e){} },2400);
    };
  }

  /* ── 2. Bouton « Отправить эту открытку » ── */
  var anchor=document.querySelector('.tg-follow')||document.querySelector('.signature');
  if(!anchor) return;
  var w=document.createElement('div'); w.className='env-wrap';
  w.innerHTML='<button class="env-btn" type="button">💌 '+(pour?'Создать свою открытку':'Отправить эту открытку')+'</button>';
  anchor.parentNode.insertBefore(w,anchor);
  var m=document.createElement('div'); m.className='env-m';
  m.innerHTML='<div class="env-f"><button class="env-x" type="button" aria-label="Закрыть">×</button>'+
    '<h3>💌 Отправить открытку</h3><p>Бесплатно. Человек откроет её и услышит стихи моим голосом.</p>'+
    '<label>Кому</label><input id="envPour" maxlength="40" placeholder="Например: Любимой Маше">'+
    '<label>От кого <span style="opacity:.6">(необязательно)</span></label><input id="envDe" maxlength="40" placeholder="Например: Иван">'+
    '<button class="env-go" type="button">Создать открытку</button>'+
    '<div class="env-r"><a id="envTg" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#2AABEE" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>Telegram</a><a id="envWa" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>WhatsApp</a><button id="envSh" type="button" style="display:none"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#f0d898" d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7a3 3 0 0 0 .1.8L8.4 11.2a3 3 0 1 0 0 3.6l6.7 3.4A3 3 0 1 0 18 16z"/></svg>MAX, VK и другие</button><button id="envCp" type="button"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#f0d898" d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/></svg>Скопировать ссылку</button><div class="env-ok" id="envOk"></div></div></div>';
  document.body.appendChild(m);
  var $=function(id){return document.getElementById(id);};
  w.querySelector('button').onclick=function(){m.classList.add('on');$('envPour').focus();};
  /* Bouton du haut, juste sous le lecteur : plus visible que celui du bas */
  var ab=document.querySelector('.audio-btn');
  if(ab && ab.parentNode){
    var t=document.createElement('div'); t.className='env-top';
    t.innerHTML='<button type="button">💌 '+(pour?'Создать свою открытку':'Отправить открытку с именем')+'</button>';
    ab.parentNode.insertBefore(t,ab.nextSibling);
    t.querySelector('button').onclick=function(){m.classList.add('on');$('envPour').focus();};
  }
  m.querySelector('.env-x').onclick=function(){m.classList.remove('on');};
  m.onclick=function(e){if(e.target===m)m.classList.remove('on');};
  var link='', shTxt='';
  m.querySelector('.env-go').onclick=function(){
    var p=clean($('envPour').value), d=clean($('envDe').value);
    if(!p){$('envPour').focus();$('envPour').style.borderColor='#e07080';return;}
    var u=location.origin+location.pathname+'?pour='+encodeURIComponent(p)+(d?'&de='+encodeURIComponent(d):'');
    link=u; var txt='💌 '+p+', для тебя открытка со стихами';
    $('envTg').href='https://t.me/share/url?url='+encodeURIComponent(u)+'&text='+encodeURIComponent(txt);
    $('envWa').href='https://wa.me/?text='+encodeURIComponent(txt+' '+u);
    shTxt=txt;
    if(navigator.share) $('envSh').style.display='flex';
    m.querySelector('.env-r').style.display='block'; this.textContent='Открытка готова ✓';
  };
  $('envSh').onclick=function(){navigator.share({text:shTxt,url:link}).catch(function(){});};
  $('envCp').onclick=function(){
    var done=function(){$('envOk').textContent='Ссылка скопирована ✓';};
    if(navigator.clipboard) navigator.clipboard.writeText(link).then(done,function(){prompt('Ссылка:',link);});
    else prompt('Ссылка:',link);
  };
})();
