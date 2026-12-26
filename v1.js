/* screens: splash, auth, home */
route('/splash', function(){
  window.__afterRender = function(){
    setTimeout(function(){ go(S.authed?'/home':'/auth', true); }, 2200);
  };
  return '<div class="splash grain"><div class="splash-in">'+
    '<div class="splash-plate"><img src="logo.png" alt="'+esc(L(D.brand))+'"></div>'+
    '<div class="splash-tag">'+esc(S.lang==='en'?'Every step builds your future':'كل خطوة بتبني مستقبلك')+'</div>'+
    '<div class="splash-sub">KHOTWA ACADEMY</div>'+
    '</div><div class="splash-line"><i></i></div>'+
    '<div class="splash-foot">'+esc(S.lang==='en'?'Accredited learning platform':'منصة تعليمية معتمدة')+'</div></div>';
}, {bare:true, noTab:true});

route('/auth', function(){
  var mode = S.authMode||'login';
  var roles = [['student','user2','student'],['parent','users','parent'],['lecturer','award','lecturer']];
  window.__afterRender = function(){};
  return '<div class="auth fade-in">'+
    '<div class="auth-logo"><img src="logo.png" alt="'+esc(L(D.brand))+'"></div>'+
    '<h1>'+esc(mode==='login' ? (S.lang==='en'?'Welcome back':'أهلًا بيك تاني') : (S.lang==='en'?'Create your account':'اعمل حسابك في دقيقة'))+'</h1>'+
    '<p class="lead">'+esc(S.lang==='en'?'Sign in to continue your courses and track your progress.':'ادخل تكمّل كورساتك وتتابع تقدّمك خطوة بخطوة.')+'</p>'+
    '<div class="roles" role="group" aria-label="'+esc(t('role'))+'">'+roles.map(function(r){
      return '<button class="role'+(S.role===r[0]?' on':'')+'" data-role="'+r[0]+'" aria-pressed="'+(S.role===r[0])+'">'+
        '<span class="ri">'+icon(r[1],18)+'</span>'+esc(t(r[2]))+'</button>';
    }).join('')+'</div>'+
    (mode==='signup' ? '<div class="field"><label for="nm">'+esc(t('name'))+'</label><input id="nm" class="inp" placeholder="'+esc(S.lang==='en'?'Your full name':'اسمك بالكامل')+'" autocomplete="name"></div>' : '')+
    '<div class="field"><label for="ph">'+esc(t('phone'))+'</label><input id="ph" class="inp" dir="ltr" inputmode="tel" placeholder="0101 234 5678" autocomplete="tel" value="'+ (mode==='login'?'0101 234 5678':'') +'"></div>'+
    '<div class="field"><label for="pw">'+esc(t('password'))+'</label><div class="inp-wrap"><input id="pw" class="inp" dir="ltr" type="password" placeholder="••••••••" autocomplete="current-password" value="'+ (mode==='login'?'khatwa2026':'') +'"><span class="ic-end">'+icon('lock',16)+'</span></div></div>'+
    (mode==='login' ? '<div style="text-align:end;margin-top:8px"><button class="tiny" style="color:var(--accent);font-weight:700" data-act="soon" data-what="'+esc(t('forgot'))+'">'+esc(t('forgot'))+'</button></div>' : '')+
    '<div style="margin-top:18px"><button class="btn btn-primary btn-block" data-act="login">'+esc(mode==='login'?t('login'):t('signup'))+'</button></div>'+
    '<div class="auth-alt">'+esc(S.lang==='en'?'or':'أو')+'</div>'+
    '<div class="social">'+
      '<button class="btn btn-line" data-act="soon" data-what="Google">'+icon('globe',17)+' Google</button>'+
      '<button class="btn btn-line" data-act="soon" data-what="Apple">'+icon('shield',17)+' Apple</button>'+
    '</div>'+
    '<div class="auth-switch">'+esc(mode==='login'?t('noAccount'):t('haveAccount'))+' <button data-act="switch-mode">'+esc(mode==='login'?t('signup'):t('login'))+'</button></div>'+
    '<div class="auth-terms">'+esc(t('terms'))+'</div>'+
  '</div>';
}, {bare:true, noTab:true, title:['تسجيل الدخول','Sign in']});

document.addEventListener('click', function(e){
  var el = e.target.closest('[data-role]');
  if(el){ S.role = el.dataset.role; saveState(); render(); }
  var sw = e.target.closest('[data-act="switch-mode"]');
  if(sw){ S.authMode = (S.authMode==='signup'?'login':'signup'); saveState(); render(); }
  var lg = e.target.closest('[data-act="login"]');
  if(lg){ S.authed = true; saveState(); toast(S.lang==='en'?'Signed in':'تم الدخول — أهلًا بيك'); setTimeout(function(){ go('/home'); }, 350); }
});

route('/home', function(){
  var me = D.me;
  var my = D.courses.filter(function(c){ return c.enrolled; });
  var cont = my[0];
  var h = '';
  h += '<div class="hello"><div style="flex:1"><div class="eyebrow">'+esc(S.lang==='en'?'Saturday, 26 December':'السبت ٢٦ ديسمبر')+'</div>'+
       '<h1>'+esc(S.lang==='en'?'Good evening, Ahmed':'مساء الخير، أحمد')+'</h1>'+
       '<div class="sub">'+esc(L(me.plan))+'</div></div>'+
       avatar('m1', 46, false)+'</div>';

  h += '<div class="continue grain"><div class="cv">'+coverArt(1,0).svg+'</div><div class="continue-in">'+
    '<div class="eyebrow">'+esc(t('continue'))+'</div>'+
    '<h3>'+esc(L(cont.t))+'</h3>'+
    '<div class="cl">'+esc(L(cont.lastLesson))+'</div>'+
    '<div class="cbar"><div class="bar"><i style="width:'+Math.round(cont.progress*100)+'%"></i></div></div>'+
    '<div class="crow"><span class="num">'+Math.round(cont.progress*100)+'%</span><span>·</span><span>'+esc(S.lang==='en'?'lesson 4 of 24':'الدرس ٤ من ٢٤')+'</span></div>'+
    '<button class="play" data-act="resume" aria-label="'+esc(t('resume'))+'">'+icon('play',20)+'</button>'+
    '</div></div>';

  h += '<div class="stats">'+
    '<div class="stat"><b class="num">'+me.hours+'</b><span>'+esc(t('statsHours'))+'</span></div>'+
    '<div class="stat"><b class="num">'+me.points+'</b><span>'+esc(t('statsSteps'))+'</span></div>'+
    '<div class="stat"><b class="num">'+my.length+'</b><span>'+esc(t('statsCourses'))+'</span></div>'+
  '</div>';

  h += '<div class="sec"><div class="sec-hd"><h2>'+esc(t('suggested'))+'</h2><button class="more" data-act="nav" data-to="/courses">'+esc(t('seeAll'))+chev(13)+'</button></div></div>'+
    '<div class="scroller">'+D.courses.filter(function(c){return !c.enrolled;}).slice(0,5).map(function(c){
      return '<button class="course-card" data-act="open-course" data-id="'+c.id+'">'+
        cover({tone:c.tone, v:c.tone, tag:L(c.tag), icon:c.icon})+
        '<div class="cc-body"><h4>'+esc(L(c.t))+'</h4><div class="cc-meta">'+stars(c.rating)+
        (c.price?money(c.price):'<span class="badge badge-ok">'+esc(S.lang==='en'?'Free':'مجاني')+'</span>')+
        '</div></div></button>';
    }).join('')+'</div>';

  h += '<div class="sec"><div class="sec-hd"><h2>'+esc(t('pkgTitle'))+'</h2><button class="more" data-act="nav" data-to="/packages">'+esc(t('seeAll'))+chev(13)+'</button></div></div>'+
    '<div class="scroller">'+D.packages.map(function(p){
      return '<div class="pkg-card grain" style="background:'+D.tones[p.tone].bg+'">'+coverArt(p.tone,1).svg+'<div class="pk-in">'+
        '<h4>'+esc(L(p.t))+'</h4><div class="pk-sub">'+esc(L(p.sub))+'</div>'+
        '<div class="pk-foot"><div>'+money(p.price)+'</div><button class="btn" data-act="open-pkg" data-id="'+p.id+'">'+esc(t('buyPkg'))+'</button></div>'+
      '</div></div>';
    }).join('')+'</div>';

  h += '<div class="sec"><div class="sec-hd"><h2>'+esc(t('teachersTitle'))+'</h2><button class="more" data-act="nav" data-to="/teachers">'+esc(t('seeAll'))+chev(13)+'</button></div></div>'+
    '<div class="scroller">'+D.teachers.slice(0,5).map(function(tc){
      return '<button class="teacher-card" data-act="open-teacher" data-id="'+tc.id+'">'+avatar(tc.av,62,tc.verified)+
        '<h4>'+esc(L(tc.name))+'</h4><p>'+esc(L(tc.spec))+'</p>'+stars(tc.rating)+'</button>';
    }).join('')+'</div>';

  h += '<div class="sec"><div class="sec-hd"><h2>'+esc(t('storeTitle'))+'</h2><button class="more" data-act="nav" data-to="/store">'+esc(t('seeAll'))+chev(13)+'</button></div>'+
    '<div class="grid2">'+D.products.slice(0,2).map(function(pr){
      return '<div class="prod"><div class="cover cover-4x3" style="background:'+D.tones[pr.tone].bg+'">'+coverArt(pr.tone,2).svg+'<span class="cover-ic">'+icon(pr.icon,30,1.2)+'</span><span class="cover-scrim"></span></div>'+
        '<div class="pd"><h4>'+esc(L(pr.t))+'</h4><div class="row">'+money(pr.price)+'<button class="btn btn-soft btn-sm" data-act="add-cart" data-id="'+pr.id+'">'+esc(t('addCart'))+'</button></div></div></div>';
    }).join('')+'</div></div>';

  h += '<div class="acad-foot"><span class="logo-tile"><img src="logo-mark.png" alt=""></span><b>'+esc(L(D.brand))+'</b><span>'+esc(t('academyFoot'))+'</span></div>';
  return h;
}, {title:['الرئيسية','Home']});

document.addEventListener('click', function(e){
  var el;
  if((el = e.target.closest('[data-act="resume"]'))){ go('/lesson/c1/3'); }
  if((el = e.target.closest('[data-act="open-course"]'))){ go('/course/'+el.dataset.id); }
  if((el = e.target.closest('[data-act="open-teacher"]'))){ go('/teacher/'+el.dataset.id); }
  if((el = e.target.closest('[data-act="open-pkg"]'))){ go('/packages'); }
  if((el = e.target.closest('[data-act="add-cart"]'))){
    var id = el.dataset.id; if(S.cart.indexOf(id)<0) S.cart.push(id); saveState();
    toast(S.lang==='en'?'Added to cart':'اتضاف للسلة');
  }
});
