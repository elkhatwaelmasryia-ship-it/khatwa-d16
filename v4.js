/* screens: account, saved, notifications, wallet, settings, support, admin */
route('/account', function(){
  var me = D.me, my = D.courses.filter(function(c){return c.enrolled;});
  var pat = '<svg class="pat" viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="1"><path d="M-10 150a90 90 0 0 1 180 0"/><path d="M150 150a90 90 0 0 1 180 0"/><path d="M300 150a90 90 0 0 1 180 0"/></g><g fill="#fff" opacity=".5"><circle cx="40" cy="30" r="2"/><circle cx="120" cy="52" r="1.6"/><circle cx="240" cy="26" r="1.8"/><circle cx="330" cy="60" r="1.6"/></g></svg>';
  var h = '<div class="profile grain">'+pat+'<div class="profile-in">'+avatar('m1',60,false)+
    '<div style="flex:1"><b>'+esc(L(me.name))+'</b><span>'+esc(L(me.plan))+'</span>'+
    '<div class="pstat"><span><b class="num">'+me.points+'</b> '+esc(t('statsSteps'))+'</span><span><b class="num">'+my.length+'</b> '+esc(t('statsCourses'))+'</span></div></div>'+
    '<button class="icon-btn" style="background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.25);color:#fff" data-act="nav" data-to="/settings" aria-label="'+esc(t('settings'))+'">'+icon('cog',18)+'</button></div></div>';

  h += '<div class="sec" style="margin-top:16px"><div class="sec-hd"><h2>'+esc(t('myCourses'))+'</h2><button class="more" data-act="nav" data-to="/courses">'+esc(t('seeAll'))+chev(13)+'</button></div>'+
    my.map(function(c){
      return '<button class="prog-card" data-act="open-course" data-id="'+c.id+'">'+cover({tone:c.tone,v:c.tone,cls:'cover-4x3',icon:c.icon})+
        '<div class="pb"><h4>'+esc(L(c.t))+'</h4><div class="pm num">'+Math.round(c.progress*100)+'% · '+c.lessons+' '+esc(t('lessons'))+'</div>'+
        '<div class="bar"><i style="width:'+Math.round(c.progress*100)+'%"></i></div></div></button>';
    }).join('')+'</div>';

  h += '<div class="sec"><div class="rows">'+
    row('star', t('saved'), S.saved.length+' '+(S.lang==='en'?'items':'عنصر'), '/saved')+
    row('bell', t('notifs'), D.notifs.length+' '+(S.lang==='en'?'new':'جديد'), '/notifications')+
    row('wallet', t('wallet'), me.balance+' '+(S.lang==='en'?'EGP':'ج.م'), '/wallet')+
    row('cog', t('settings'), '', '/settings')+
    row('support', t('supportTitle'), '', '/support')+
    row('chart', t('admin'), '', '/admin')+
  '</div></div>';

  h += '<div class="sec"><button class="rowitem" style="border-radius:16px;border:1px solid var(--line);background:var(--surface)" data-act="logout">'+
    '<span class="ri" style="background:rgba(180,72,58,.12);color:#B4483A">'+icon('logout',17)+'</span>'+
    '<span class="rt"><b style="color:#B4483A">'+esc(t('logout'))+'</b></span></button></div>';
  h += '<div class="acad-foot"><span class="logo-tile"><img src="logo-mark.png" alt=""></span><b>'+esc(L(D.brand))+'</b><span>'+esc(t('academyFoot'))+'</span></div>';
  return h;
}, {title:['حسابي','Account']});

function row(ic, label, sub, to){
  return '<button class="rowitem" data-act="nav" data-to="'+to+'"><span class="ri">'+icon(ic,17)+'</span>'+
    '<span class="rt"><b>'+esc(label)+'</b>'+(sub?'<span class="num">'+esc(sub)+'</span>':'')+'</span>'+
    '<span class="chev">'+chev(15)+'</span></button>';
}
window.row = row;

document.addEventListener('click', function(e){
  if(e.target.closest('[data-act="logout"]')){ S.authed=false; saveState(); go('/auth'); }
});

route('/saved', function(){
  var list = D.courses.slice(2,6);
  return '<div class="sec" style="margin-top:14px">'+list.map(function(c){
    return '<button class="course-row" data-act="open-course" data-id="'+c.id+'">'+cover({tone:c.tone,v:c.tone,cls:'cover-4x3',icon:c.icon})+
      '<div class="cr-b"><h4>'+esc(L(c.t))+'</h4><div class="tiny">'+esc(L(c.sub))+'</div>'+
      '<div class="meta">'+stars(c.rating)+money(c.price)+'</div></div></button>';
  }).join('')+'</div>';
}, {title:['المحفوظات','Saved']});

route('/notifications', function(){
  return '<div class="sec" style="margin-top:14px">'+D.notifs.map(function(n){
    return '<div class="notif"><span class="ni">'+icon(n.icon,17)+'</span><div style="flex:1"><b>'+esc(L(n.t))+'</b><p>'+esc(L(n.d))+'</p><span>'+esc(L(n.time))+'</span></div></div>';
  }).join('')+'</div>';
}, {title:['الإشعارات','Notifications']});

route('/wallet', function(){
  var me = D.me;
  return '<div class="wallet grain"><div class="wlab">'+esc(t('balance'))+'</div><div class="wval num">'+me.balance+' <span style="font-size:13px;font-weight:600;opacity:.7">'+(S.lang==='en'?'EGP':'ج.م')+'</span></div>'+
    '<div class="steps">'+icon('star',13)+'<span class="num">'+me.points+'</span> '+esc(t('statsSteps'))+'</div>'+
    '<div class="wrow"><button class="btn" data-act="soon" data-what="'+esc(t('topUp'))+'">'+esc(t('topUp'))+'</button><button class="btn" data-act="soon" data-what="'+esc(t('history'))+'">'+esc(t('history'))+'</button></div></div>'+
    '<div class="sec"><div class="sec-hd"><h2>'+esc(S.lang==='en'?'Recent activity':'آخر العمليات')+'</h2></div><div class="rows">'+
      [['اشتراك في كورس الفيزياء','-450','Subscription — Physics course'],['شحن بالمحفظة','+500','Wallet top-up'],['شراء كتاب الفيزياء','-180','Physics book purchase']].map(function(r){
        return '<div class="rowitem"><span class="ri">'+icon('wallet',16)+'</span><span class="rt"><b>'+esc(S.lang==='en'?r[2]:r[0])+'</b><span>'+esc(S.lang==='en'?'26 Dec':'٢٦ ديسمبر')+'</span></span>'+
          '<b class="num" style="font-size:13px;color:'+(r[1][0]==='+'?'var(--ok)':'var(--ink)')+'">'+r[1]+'</b></div>';
      }).join('')+'</div></div>';
}, {title:['المحفظة','Wallet']});

route('/settings', function(){
  var accents = [['clay','#C05F3C'],['brick','#A63A3A'],['cobalt','#2F5D8C'],['stone','#6F6A63'],['violet','#6B5A8E'],['teal','#2F7B74']];
  var dark = S.theme==='dark';
  var h = '<div class="sec" style="margin-top:14px"><div class="sec-hd"><h2>'+esc(t('appearance'))+'</h2></div>'+
    '<div class="set-group" style="margin:0"><div class="set-row"><div class="st"><b>'+esc(t('dark'))+'</b><span>'+esc(S.lang==='en'?'Warm dark palette':'بالِت غامق دافي')+'</span></div>'+
      '<button class="switch'+(dark?' on':'')+'" data-act="toggle-dark" role="switch" aria-checked="'+dark+'"><i></i></button></div>'+
    '<div class="set-row" style="display:block"><b style="font-size:13.5px">'+esc(t('accent'))+'</b><div class="accents">'+
      accents.map(function(a){
        return '<button class="acc'+(S.accentName===a[0]||(!S.accentName&&a[0]==='clay')?' on':'')+'" data-accent="'+a[0]+'" aria-label="'+a[0]+'" style="background:'+a[1]+'"></button>';
      }).join('')+'</div></div></div></div>';

  h += '<div class="sec"><div class="sec-hd"><h2>'+esc(t('language'))+'</h2></div><div class="set-group" style="margin:0"><div class="set-row"><div class="st"><b>'+esc(t('language'))+'</b><span>'+esc(S.lang==='en'?'Interface language':'لغة الواجهة')+'</span></div>'+
    '<div class="seg" style="width:130px"><button class="'+(S.lang==='ar'?'on':'')+'" data-lang="ar">العربية</button><button class="'+(S.lang==='en'?'on':'')+'" data-lang="en">English</button></div></div></div></div>';

  h += '<div class="sec"><div class="sec-hd"><h2>'+esc(S.lang==='en'?'Preferences':'التفضيلات')+'</h2></div><div class="set-group" style="margin:0">'+
    '<div class="set-row"><div class="st"><b>'+esc(t('notifications'))+'</b><span>'+esc(S.lang==='en'?'Lesson and offer alerts':'تنبيهات الدروس والعروض')+'</span></div><button class="switch on" data-act="toggle-notif" role="switch" aria-checked="true"><i></i></button></div>'+
    '<div class="set-row"><div class="st"><b>'+esc(t('wifiOnly'))+'</b><span>'+esc(S.lang==='en'?'Save mobile data':'توفير باقة الموبايل')+'</span></div><button class="switch on" data-act="toggle-wifi" role="switch" aria-checked="true"><i></i></button></div>'+
    '<button class="set-row" data-act="soon" data-what="'+esc(S.lang==='en'?'Font size':'حجم الخط')+'"><div class="st"><b>'+esc(S.lang==='en'?'Font size':'حجم الخط')+'</b><span>'+esc(S.lang==='en'?'Default':'افتراضي')+'</span></div><span class="chev">'+chev(15)+'</span></button>'+
  '</div></div>';
  h += '<div class="sec"><div class="tiny" style="text-align:center">'+esc(L(D.brand))+' · '+(S.lang==='en'?'version':'إصدار')+' 1.0 (demo)</div></div>';
  return h;
}, {title:['الإعدادات','Settings']});

document.addEventListener('click', function(e){
  if(e.target.closest('[data-act="toggle-dark"]')){ setTheme(S.theme==='dark'?'light':'dark'); render(); }
  var a = e.target.closest('[data-accent]');
  if(a){ setAccent(a.dataset.accent); render(); }
  var l = e.target.closest('[data-lang]');
  if(l){ setLang(l.dataset.lang); }
  var sw = e.target.closest('[data-act="toggle-notif"], [data-act="toggle-wifi"]');
  if(sw){ sw.classList.toggle('on'); sw.setAttribute('aria-checked', sw.classList.contains('on')); toast(S.lang==='en'?'Saved':'اتحفظ'); }
});

route('/support', function(){
  var h = '<div class="sup-hero grain"><div style="display:inline-grid;place-items:center;width:52px;height:52px;border-radius:16px;background:rgba(255,255,255,.18)">'+icon('headset',24)+'</div>'+
    '<h2>'+esc(S.lang==='en'?'We’re with you':'إحنا معاك')+'</h2><p>'+esc(S.lang==='en'?'Average reply time: 12 minutes, 9am–11pm.':'متوسط الرد ١٢ دقيقة، من ٩ص لـ ١١م.')+'</p></div>';
  h += [['phone',S.lang==='en'?'Call us':'اتصل بينا','0100 123 4567'],['mail',S.lang==='en'?'Email':'إيميل','support@khatwa.academy'],['note',S.lang==='en'?'Message on WhatsApp':'كلّمنا على واتساب','0100 123 4567']].map(function(c){
    return '<button class="chan" data-act="soon" data-what="'+esc(c[1])+'"><span class="ci">'+icon(c[0],18)+'</span><div style="flex:1"><b>'+esc(c[1])+'</b><span class="num">'+esc(c[2])+'</span></div>'+chev(15)+'</button>';
  }).join('');
  h += '<div class="sec" style="margin-top:18px"><div class="sec-hd"><h2>'+esc(S.lang==='en'?'Common questions':'أسئلة متكررة')+'</h2></div><div class="faq">'+
    D.faq.map(function(f,i){
      return '<div class="faq-i"><button data-faq="'+i+'"><span style="flex:1">'+esc(L(f.q))+'</span><span class="chev-ind">'+icon('chevron',14)+'</span></button><div class="ans">'+esc(L(f.a))+'</div></div>';
    }).join('')+'</div></div>';
  return h;
}, {title:['الدعم الفني','Support']});

document.addEventListener('click', function(e){
  var f = e.target.closest('[data-faq]');
  if(f){ var on=f.parentNode.classList.toggle('open'); var ci=f.querySelector('.chev-ind'); if(ci) ci.style.transform = on ? 'rotate(90deg)' : 'none'; }
});

route('/admin', function(){
  var a = D.admin, r = S.range||30;
  var k = r===7 ? {rev:48200, st:640, sub:96, comp:71} : r===90 ? {rev:441300, st:5120, sub:1480, comp:64} : {rev:148500, st:3420, sub:512, comp:68};
  var h = '<div class="admin-hd"><div style="flex:1"><h1>'+esc(t('admin'))+'</h1><div class="tiny">'+esc(S.lang==='en'?'Khatwa Academy · demo data':'الخطوة أكاديمي · بيانات تجريبية')+'</div></div><span class="live"><span style="width:5px;height:5px;border-radius:50%;background:currentColor"></span>LIVE</span></div>';
  h += '<div class="kpis">'+
    kpi('chart', t('revenue'), money(k.rev), '+12.4%')+
    kpi('users', t('activeStudents'), k.st.toLocaleString('en-US'), '+6.1%')+
    kpi('award', t('subs'), k.sub.toLocaleString('en-US'), '+3.8%')+
    kpi('bookOpen', t('completion'), k.comp+'%', '-1.2%', true)+
  '</div>';
  h += '<div class="chart-card"><div class="ch-hd"><h3>'+esc(t('revenue'))+'</h3>'+
    '<div class="seg" style="width:150px">'+[7,30,90].map(function(d){ return '<button class="'+(r===d?'on':'')+'" data-range="'+d+'">'+d+(S.lang==='en'?'d':'ي')+'</button>'; }).join('')+'</div></div>'+
    '<div class="bars">'+a.rev.map(function(v,i){
      var max = Math.max.apply(null, a.rev);
      return '<div class="b'+(i===a.rev.length-1?' on':'')+'"><i style="height:'+Math.round(v/max*88)+'%"></i><span>'+esc(S.lang==='en'?a.months[i].slice(0,3):a.months[i].slice(0,4))+'</span></div>';
    }).join('')+'</div></div>';
  h += '<div class="chart-card"><div class="ch-hd"><h3>'+esc(t('topCourses'))+'</h3><span class="tiny">'+esc(S.lang==='en'?'by revenue':'بالإيراد')+'</span></div>'+
    D.courses.slice(0,3).map(function(c,i){
      return '<div class="row" style="padding:7px 0;border-bottom:1px solid var(--line-2)"><span class="num tiny" style="width:14px">'+(i+1)+'</span>'+
        '<div style="flex:1;min-width:0"><b style="font-size:12.5px;font-weight:700;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(L(c.t))+'</b>'+
        '<div class="tiny num">'+c.students.toLocaleString('en-US')+' '+esc(t('students'))+'</div></div>'+money(c.price)+'</div>';
    }).join('')+'</div>';
  h += '<div class="chart-card" style="margin-bottom:20px"><div class="ch-hd"><h3>'+esc(t('latestStudents'))+'</h3></div>'+
    '<table class="mini-table"><thead><tr><th>'+esc(t('name'))+'</th><th>'+esc(S.lang==='en'?'Course':'الكورس')+'</th><th>'+esc(S.lang==='en'?'Status':'الحالة')+'</th><th>'+esc(S.lang==='en'?'Progress':'التقدم')+'</th></tr></thead><tbody>'+
    a.students.map(function(s){
      var cls = s.s==='نشط'?'ok':s.s==='جديد'?'warn':'';
      var lbl = S.lang==='en' ? (s.s==='نشط'?'Active':s.s==='جديد'?'New':'Paused') : s.s;
      return '<tr><td><b>'+esc(s.n)+'</b></td><td class="tiny">'+esc(s.c)+'</td><td><span class="pill '+cls+'">'+esc(lbl)+'</span></td><td class="num">'+esc(s.p)+'</td></tr>';
    }).join('')+'</tbody></table></div>';
  return h;
}, {title:['لوحة الأدمن','Admin']});

function kpi(ic, label, val, delta, down){
  return '<div class="kpi"><div class="kl">'+icon(ic,13)+esc(label)+'</div><b class="num">'+val+'</b><div class="kd'+(down?' down':'')+'">'+esc(delta)+'</div></div>';
}

document.addEventListener('click', function(e){
  var r = e.target.closest('[data-range]');
  if(r){ S.range = parseInt(r.dataset.range,10); saveState(); render(); }
});
