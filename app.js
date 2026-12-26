/* core: state, router, header, tabbar, helpers */
(function(){
  var S = { theme:'light', accent:'#C05F3C', accentDeep:'#8E3F23', accentSoft:'rgba(192,95,60,.13)', lang:'ar',
            role:'student', authed:false, saved:[], cart:[], rated:0, quiz:{i:0,ans:[],done:false}, sort:'new', filter:'all', view:'grid', range:30 };
  try{ var st=JSON.parse(localStorage.getItem('khatwa_d16')||'{}'); for(var k in st){ if(k in S) S[k]=st[k]; } }catch(e){}
  function save(){ try{ localStorage.setItem('khatwa_d16', JSON.stringify(S)); }catch(e){} }
  window.S = S; window.saveState = save;

  var L = function(pair){ if(!pair) return ''; return S.lang==='en' ? (pair[1]||pair[0]) : pair[0]; };
  var t = function(k){ var v=D.i18n[k]; return v ? L(v) : k; };
  window.L = L; window.t = t;

  /* ---------- icons ---------- */
  var P = {
    home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    book:'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z M20 18v3H6.5',
    users:'M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20 M9 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7 M17 4a3.5 3.5 0 0 1 0 7 M22 20v-1.5a4 4 0 0 0-3-3.87',
    bag:'M4 8h16l-1.2 12H5.2z M9 8V6a3 3 0 0 1 6 0v2',
    user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16 M21 21l-4.3-4.3',
    filter:'M3 6h18 M6 12h12 M10 18h4',
    sort:'M4 7h10 M4 12h7 M4 17h4 M17 5v14 M17 19l3-3 M17 19l-3-3',
    play:'M8 5.5v13l11-6.5z', lock:'M6 11h12v10H6z M9 11V7.5a3 3 0 0 1 6 0V11',
    star:'M12 3.5l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.9l6.1-.8z',
    bell:'M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7 M10.3 20a2 2 0 0 0 3.4 0',
    wallet:'M3 8a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M16 12.5h2.5',
    cog:'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7 M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 14.9H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 3V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1.9 1.2',
    support:'M4 13v-1a8 8 0 0 1 16 0v1 M4 13h3v6H5a1 1 0 0 1-1-1z M20 13h-3v6h2a1 1 0 0 0 1-1z M17 19a3 3 0 0 1-3 3h-1',
    chart:'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
    check:'M4.5 12.5 9 17l10.5-11', chevron:'M9 5l7 7-7 7', chevronL:'M15 5l-7 7 7 7',
    plus:'M12 5v14 M5 12h14', minus:'M5 12h14', close:'M6 6l12 12 M18 6L6 18',
    download:'M12 3v12 M7 11l5 5 5-5 M4 20h16', clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18 M12 7v5l3.5 2',
    moon:'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z', globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18 M3.5 9h17 M3.5 15h17 M12 3a15 15 0 0 1 0 18 M12 3a15 15 0 0 0 0 18',
    grid:'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z', list:'M4 6h16 M4 12h16 M4 18h16',
    tag:'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0l-7.2-7.2A2 2 0 0 1 3 12V4h8a2 2 0 0 1 1.4.6l8.2 8.2a2 2 0 0 1 0 2.6z M7.5 7.5h.01',
    note:'M5 4h9l5 5v11H5z M14 4v5h5', shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
    arrowUp:'M12 19V5 M6 11l6-6 6 6', logout:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9',
    user2:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    mail:'M3 6h18v12H3z M3 6l9 7 9-7', phone:'M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2',
    atom:'M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M12 3c4 0 7 4 7 9s-3 9-7 9-7-4-7-9 3-9 7-9 M4.5 7.5c2-3.5 6.5-4 10-2s5 6 3 9.5-6.5 4-10 2-5-6-3-9.5',
    heart:'M12 20s-7-4.5-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.5 12 20 12 20z',
    flask:'M9 3h6 M10 3v6L5 19a2 2 0 0 0 1.8 2h10.4A2 2 0 0 0 19 19l-5-10V3 M7.5 14h9',
    code:'M9 8l-5 4 5 4 M15 8l5 4-5 4', calc:'M5 3h14v18H5z M8 7h8 M8 12h.01 M12 12h.01 M16 12h.01 M8 16h.01 M12 16h.01 M16 16h.01',
    chip:'M8 8h8v8H8z M4 9h2 M4 14h2 M18 9h2 M18 14h2 M9 4v2 M14 4v2 M9 18v2 M14 18v2',
    pill:'M10.5 3.5 3.5 10.5a4.5 4.5 0 0 0 6.4 6.4l7-7a4.5 4.5 0 0 0-6.4-6.4z M8 8l8 8',
    notebook:'M6 3h13v18H6z M6 7H4 M6 12H4 M6 17H4', shirt:'M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3-4 3z',
    case:'M3 8h18v11H3z M9 8V6h6v2 M3 13h18', share:'M12 3v12 M8 7l4-4 4 4 M4 14v6h16v-6',
    award:'M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10 M8.5 14 7 21l5-3 5 3-1.5-7', headset:'M4 13v-1a8 8 0 0 1 16 0v1 M4 13h3v6H5a1 1 0 0 1-1-1z M20 13h-3v6h2a1 1 0 0 0 1-1z',
    bookOpen:'M12 6c-2-1.5-5-2-8-2v13c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z M12 6v15'
  };
  window.icon = function(name, size, sw){
    var d = P[name] || P.book; size = size||20; sw = sw||1.7;
    return '<svg class="ic" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
  };

  /* ---------- money / misc ---------- */
  window.money = function(v){ return '<span class="price num">'+v.toLocaleString('en-US')+'<span class="cur">'+ (S.lang==='en'?'EGP':'ج.م') +'</span></span>'; };
  window.stars = function(r, cnt){
    var s = '<span class="stars"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.5l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.9l6.1-.8z"/></svg><span class="val num">'+r.toFixed(1)+'</span>';
    if(cnt) s += '<span class="cnt num">('+cnt+')</span>';
    return s+'</span>';
  };
  window.esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]; }); };
  window.toast = function(msg){
    var h = document.getElementById('toast-host');
    h.innerHTML = '<div class="toast">'+esc(msg)+'</div>';
    clearTimeout(window.__tt); window.__tt = setTimeout(function(){ h.innerHTML=''; }, 2100);
  };
  window.soon = function(what){ toast((what? what+' — ':'') + t('soon')); };

  /* ---------- cover art ---------- */
  var ART = {
    arcs:'<svg class="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.30)" stroke-width="1.2"><path d="M20 190a150 150 0 0 1 300 0"/><path d="M60 190a110 110 0 0 1 220 0"/><path d="M100 190a70 70 0 0 1 140 0"/></g><circle cx="252" cy="42" r="26" fill="rgba(255,255,255,.10)"/><g fill="rgba(255,255,255,.07)"><rect x="-20" y="120" width="360" height="80"/></g></svg>',
    arch:'<svg class="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M96 180V96a64 64 0 0 1 128 0v84" fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.28)" stroke-width="1.2"/><path d="M124 180v-84a36 36 0 0 1 72 0v84" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.2"/><g stroke="rgba(255,255,255,.16)" stroke-width="1"><path d="M0 150h320M0 164h320"/></g></svg>',
    dots:'<svg class="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="rgba(255,255,255,.16)">'+ (function(){var s='';for(var y=0;y<7;y++)for(var x=0;x<12;x++){s+='<circle cx="'+(20+x*26)+'" cy="'+(18+y*26)+'" r="2.2"/>';}return s;})() +'</g></svg>',
    lines:'<svg class="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="rgba(255,255,255,.18)" stroke-width="1.2" fill="none">'+ (function(){var s='';for(var i=0;i<8;i++){s+='<path d="M'+(i*46-30)+' 190 Q '+(i*46+20)+' 90 '+(i*46+70)+' -10"/>';}return s;})() +'</g></svg>'
  };
  var ARTK = ['arcs','arch','dots','lines'];
  window.coverArt = function(tone, variant){
    var tn = D.tones[tone||0];
    return {style:'background:'+tn.bg, svg:ART[ARTK[(variant||tone||0)%ARTK.length]]};
  };
  window.cover = function(o){
    var a = coverArt(o.tone, o.v);
    var ic = o.icon ? '<span class="cover-ic">'+icon(o.icon, o.iconSize||34, 1.25)+'</span>' : '';
    return '<div class="cover '+(o.cls||'cover-16x9')+'" style="'+a.style+'">'+a.svg+ ic +
      '<span class="cover-scrim"></span>'+
      (o.tag?'<span class="ctag">'+esc(o.tag)+'</span>':'')+
      (o.lock?'<span class="lock">'+icon('lock',10,2)+esc(t('locked'))+'</span>':'')+
      (o.title?'<span class="ct">'+esc(o.title)+'</span>':'')+'</div>';
  };

  /* ---------- avatar ---------- */
  var AV = {
    m1:{bg:'#F0DCCB',fg:'#A85535'}, m2:{bg:'#EDD9C6',fg:'#96502F'},
    m3:{bg:'#F2E1D1',fg:'#8E5334'}, m4:{bg:'#E9D5C2',fg:'#A05A38'},
    f1:{bg:'#EFDCCB',fg:'#8E3F23',hijab:true}, f2:{bg:'#E9D8C6',fg:'#7A4227',hijab:true},
    f3:{bg:'#F0E1D2',fg:'#9A5636',hijab:true}, f4:{bg:'#E7D5C3',fg:'#8A4A2C',hijab:true}
  };
  window.avatar = function(kind, size, verified){
    var a = AV[kind]||AV.m1; size = size||48;
    var inner;
    if(a.hijab){
      inner = '<path d="M32 11c-11 0-17.5 7.6-17.5 18.5 0 8.6 4 15 10 17.4l-8 12.1h31l-8-12.1c6-2.4 10-8.8 10-17.4C49.5 18.6 43 11 32 11z" fill="'+a.fg+'"/>'+
              '<circle cx="32" cy="30" r="10.2" fill="'+a.bg+'"/>'+
              '<path d="M22 30c0-6.6 4.4-11.4 10-11.4S42 23.4 42 30" fill="none" stroke="'+a.fg+'" stroke-width="2.4" opacity=".35"/>';
    } else {
      inner = '<circle cx="32" cy="24.5" r="11" fill="'+a.fg+'"/>'+
              '<path d="M9 64c1.6-11.6 10.6-18.4 23-18.4S53.4 52.4 55 64z" fill="'+a.fg+'"/>'+
              '<path d="M26 45.5h12l-2 6h-8z" fill="'+a.bg+'" opacity=".25"/>';
    }
    return '<span class="av-wrap"><span class="av" style="width:'+size+'px;height:'+size+'px;background:'+a.bg+'">'+
      '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="'+a.bg+'"/>'+inner+'</svg></span>'+
      (verified?'<span class="verified">'+icon('check',10,3)+'</span>':'')+'</span>';
  };

  window.chev = function(size, sw){ return icon(S.lang==='en'?'chevron':'chevronL', size||15, sw||1.7); };
  window.backIcon = function(size){ return icon(S.lang==='en'?'chevronL':'chevron', size||18); };

  /* ---------- router ---------- */
  var ROUTES = {};
  window.route = function(path, fn, opts){ ROUTES[path] = {fn:fn, opts:opts||{}}; };
  window.go = function(path, replace){ if(replace) location.replace('#'+path); else location.hash = path; };
  window.back = function(){ if(history.length>1) history.back(); else go('/home'); };

  function current(){ return (location.hash||'#/splash').replace(/^#/,'') || '/splash'; }

  window.render = function(){
    var path = current();
    var seg = path.split('/').filter(Boolean);        // ['course','c1']
    var key = '/'+seg[0];
    var r = ROUTES[key] || ROUTES['/home'];
    var main = document.getElementById('main');
    var out = r.fn(seg[1], seg[2]);
    main.className = 'main' + (r.opts.noTab ? ' no-tab':'');
    main.innerHTML = out;
    paintHeader(r, seg, path);
    paintTab(r, seg, path);
    if(window.__afterRender) { window.__afterRender(seg, path); window.__afterRender = null; }
    window.scrollTo(0, 0);
    document.title = (r.opts.title ? L(r.opts.title)+' — ' : '') + L(D.brand);
  };

  function paintHeader(r, seg, path){
    var hdr = document.getElementById('hdr');
    var o = r.opts;
    if(o.bare){ hdr.style.display='none'; return; }
    hdr.style.display='flex';
    var ctxTitle = o.title ? L(o.title) : '';
    var isRoot = ['/home','/courses','/store','/account'].indexOf('/'+seg[0])>=0;
    var right = o.back || !isRoot
      ? '<button class="back-btn" data-act="back" aria-label="'+ (S.lang==='en'?'Back':'رجوع') +'">'+backIcon(18)+'</button>'
      : '<span class="logo-tile"><img src="logo.png" alt="'+esc(L(D.brand))+'"></span>';
    var title = isRoot ? '<div class="hdr-brand"><div><div class="hdr-t">'+esc(L(D.brand))+'</div><div class="hdr-s">'+esc(ctxTitle||t('academyFoot'))+'</div></div></div>'
                       : '<div class="hdr-brand"><div class="hdr-title">'+esc(ctxTitle)+'</div></div>';
    var actions = o.actions===false ? '' : (o.actions||'');
    if(!actions && isRoot) actions = '<button class="icon-btn plain" data-act="notifs" aria-label="'+esc(t('notifs'))+'">'+icon('bell',20)+'<span class="dot"></span></button>';
    hdr.innerHTML = right + title + '<div class="hdr-spacer"></div>' + actions;
  }

  function paintTab(r, seg, path){
    var nav = document.getElementById('tabbar');
    if(r.opts.noTab){ nav.style.display='none'; return; }
    nav.style.display='block';
    var on = seg[0];
    var items = [
      {k:'home', ic:'home', l:'home'},
      {k:'courses', ic:'book', l:'courses'},
      {k:'assistant', mid:true},
      {k:'store', ic:'bag', l:'store'},
      {k:'account', ic:'user', l:'account'}
    ];
    nav.innerHTML = '<div class="tabbar-inner">'+items.map(function(it){
      if(it.mid) return '<button class="tab tab-mid" data-act="assistant" aria-label="'+esc(t('assistant'))+'"><span class="mid-btn"><img src="logo-mark.png" alt=""></span><span class="tab-lbl">'+esc(t('assistant'))+'</span></button>';
      var active = (on===it.k) || (it.k==='courses' && (on==='course'||on==='lesson'||on==='quiz'||on==='teachers')) || (it.k==='store' && on==='packages');
      return '<button class="tab'+(active?' on':'')+'" data-act="nav" data-to="/'+it.k+'" aria-label="'+esc(t(it.l))+'"'+(active?' aria-current="page"':'')+'>'+icon(it.ic,21)+'<span class="tab-lbl">'+esc(t(it.l))+'</span></button>';
    }).join('')+'</div>';
  }

  /* ---------- scroll behaviour ---------- */
  var lastY = 0, navHidden = false;
  window.addEventListener('scroll', function(){
    var y = window.scrollY||0, nav = document.getElementById('tabbar'), hdr = document.getElementById('hdr');
    hdr.classList.toggle('scrolled', y>4);
    if(y>90 && y>lastY+6 && !navHidden){ nav.classList.add('hide'); navHidden=true; }
    else if((y<lastY-6 || y<60) && navHidden){ nav.classList.remove('hide'); navHidden=false; }
    lastY = y;
  }, {passive:true});

  /* ---------- global actions ---------- */
  document.addEventListener('click', function(e){
    var el = e.target.closest('[data-act]');
    if(!el) return;
    var act = el.dataset.act;
    if(act==='nav'){ go(el.dataset.to); }
    else if(act==='back'){ back(); }
    else if(act==='notifs'){ go('/notifications'); }
    else if(act==='assistant'){ sheet('<h3>'+esc(S.lang==='en'?'Khatwa Assistant':'مساعد خطوة')+'</h3><p class="muted" style="font-size:13px">'+esc(S.lang==='en'?'Ask about any lesson, get a summary or a practice quiz. Launching soon.':'اسأل عن أي درس، خد ملخص أو كويز تدريبي. الخدمة هتفتح قريب.')+'</p><div style="margin-top:14px"><button class="btn btn-primary btn-block" data-act="close-sheet">'+esc(t('soon'))+'</button></div>'); }
    else if(act==='close-sheet'){ closeSheet(); }
    else if(act==='soon'){ soon(el.dataset.what); }
  });

  /* ---------- sheet ---------- */
  window.sheet = function(html){
    var host = document.getElementById('sheet-host');
    host.innerHTML = '<div class="sheet"><div class="sheet-grip"></div>'+html+'</div>';
    document.getElementById('overlay').classList.add('on');
    requestAnimationFrame(function(){ host.querySelector('.sheet').classList.add('on'); });
    host.setAttribute('aria-hidden','false');
  };
  window.closeSheet = function(){
    var host = document.getElementById('sheet-host');
    var sh = host.querySelector('.sheet'); if(sh) sh.classList.remove('on');
    document.getElementById('overlay').classList.remove('on');
    setTimeout(function(){ host.innerHTML=''; host.setAttribute('aria-hidden','true'); }, 300);
  };
  document.getElementById('overlay').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeSheet(); });

  /* ---------- theme ---------- */
  window.setTheme = function(v){
    S.theme = v; save();
    document.documentElement.setAttribute('data-theme', v==='dark'?'dark':'light');
    var m = document.querySelector('meta[name="theme-color"]'); if(m) m.setAttribute('content', v==='dark'?'#171110':'#FAF4EC');
  };
  window.setAccent = function(name){
    var map = {
      clay:['#C05F3C','#8E3F23','rgba(192,95,60,.13)'],
      brick:['#A63A3A','#7A2626','rgba(166,58,58,.13)'],
      cobalt:['#2F5D8C','#1E3F63','rgba(47,93,140,.13)'],
      stone:['#6F6A63','#4C4842','rgba(111,106,99,.14)'],
      violet:['#6B5A8E','#4B3D69','rgba(107,90,142,.13)'],
      teal:['#2F7B74','#1F5751','rgba(47,123,116,.13)']
    }[name] || ['#C05F3C','#8E3F23','rgba(192,95,60,.13)'];
    S.accent=map[0]; S.accentDeep=map[1]; S.accentSoft=map[2]; S.accentName=name; save();
    var r=document.documentElement;
    r.style.setProperty('--accent',map[0]); r.style.setProperty('--accent-deep',map[1]); r.style.setProperty('--accent-soft',map[2]);
  };
  window.setLang = function(v){
    S.lang = v; save();
    var r=document.documentElement;
    r.setAttribute('lang', v==='en'?'en':'ar'); r.setAttribute('dir', v==='en'?'ltr':'rtl');
    render();
  };

  window.addEventListener('hashchange', render);
  window.addEventListener('DOMContentLoaded', function(){
    if(!location.hash) location.replace('#/splash');
    render();
  });
})();
