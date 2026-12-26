/* screens: teachers, teacher, packages, store */
route('/teachers', function(){
  var grid = (S.view||'grid')==='grid';
  var h = '<div class="row" style="padding:8px 16px 0;justify-content:space-between"><div><div class="eyebrow">'+esc(S.lang==='en'?'Our team':'الفريق')+'</div><h1 style="font-size:19px;font-weight:800">'+esc(t('teachersTitle'))+'</h1></div>'+
    '<div class="viewtoggle"><button class="'+(grid?'on':'')+'" data-view="grid" aria-label="'+esc(t('grid'))+'">'+icon('grid',15)+'</button><button class="'+(grid?'':'on')+'" data-view="list" aria-label="'+esc(t('list'))+'">'+icon('list',15)+'</button></div></div>';
  if(grid){
    h += '<div class="tgrid" style="margin-top:14px">'+D.teachers.map(function(tc){
      return '<button class="tcard" data-act="open-teacher" data-id="'+tc.id+'">'+avatar(tc.av,66,tc.verified)+
        '<h4>'+esc(L(tc.name))+'</h4><p>'+esc(L(tc.spec))+'</p>'+stars(tc.rating)+'</button>';
    }).join('')+'</div>';
  } else {
    h += '<div class="tlist" style="margin-top:14px">'+D.teachers.map(function(tc){
      return '<button class="trow" data-act="open-teacher" data-id="'+tc.id+'">'+avatar(tc.av,52,tc.verified)+
        '<div class="tb"><b>'+esc(L(tc.name))+'</b><span>'+esc(L(tc.spec))+'</span></div>'+
        '<div style="text-align:end">'+stars(tc.rating)+'<div class="tiny num">'+tc.courses+' '+(S.lang==='en'?'courses':'كورس')+'</div></div></button>';
    }).join('')+'</div>';
  }
  return h;
}, {title:['المحاضرين','Teachers']});

document.addEventListener('click', function(e){
  var v = e.target.closest('[data-view]');
  if(v){ S.view = v.dataset.view; saveState(); render(); }
});

route('/teacher', function(id){
  var tc = D.teachers.filter(function(x){return x.id===id;})[0] || D.teachers[0];
  var mine = D.courses.filter(function(c){ return c.teacher===tc.id; });
  var h = '<div class="th-hero">'+avatar(tc.av,96,tc.verified)+'<h1>'+esc(L(tc.name))+'</h1><div class="sp">'+esc(L(tc.spec))+'</div>'+
    '<div class="th-stats"><div><b class="num">'+stars(tc.rating)+'</b><span>'+esc(t('rating'))+'</span></div>'+
    '<div><b class="num">'+tc.students.toLocaleString('en-US')+'</b><span>'+esc(t('students'))+'</span></div>'+
    '<div><b class="num">'+tc.courses+'</b><span>'+esc(S.lang==='en'?'courses':'كورس')+'</span></div></div></div>';
  h += '<div class="bio">'+esc(L(tc.bio))+'</div>';
  h += '<div class="grade-block"><h3><i></i>'+esc(S.lang==='en'?'Courses':'الكورسات')+'</h3>'+
    '<div class="sec" style="margin-top:0">'+mine.map(function(c){
      return '<button class="course-row" data-act="open-course" data-id="'+c.id+'">'+cover({tone:c.tone,v:c.tone,cls:'cover-4x3',icon:c.icon})+
        '<div class="cr-b"><h4>'+esc(L(c.t))+'</h4><div class="tiny">'+esc(L(c.sub))+'</div>'+
        '<div class="meta">'+stars(c.rating)+ (c.price?money(c.price):'<span class="badge badge-ok">'+esc(S.lang==='en'?'Free':'مجاني')+'</span>')+'</div></div></button>';
    }).join('')+'</div></div>';
  return h;
}, {title:['صفحة المحاضر','Teacher']});

route('/packages', function(){
  var p0 = D.packages[0];
  var h = '<div class="offer grain"><div class="art" style="position:absolute;inset:0;opacity:.5">'+coverArt(1,1).svg+'</div><div class="offer-in">'+
    '<div class="eyebrow">'+esc(S.lang==='en'?'Limited offer':'عرض محدود')+'</div>'+
    '<h2>'+esc(S.lang==='en'?'25% off the Secondary package':'خصم ٢٥٪ على باقة الثانوية')+'</h2>'+
    '<p>'+esc(S.lang==='en'?'Five courses, exam solving and weekly live reviews.':'٥ كورسات مع حل امتحانات ومراجعات أسبوعية.')+'</p>'+
    '<div class="cd"><div><b class="num">03</b><span>'+esc(S.lang==='en'?'days':'يوم')+'</span></div><div><b class="num">14</b><span>'+esc(S.lang==='en'?'hrs':'ساعة')+'</span></div><div><b class="num">22</b><span>'+esc(S.lang==='en'?'min':'دقيقة')+'</span></div></div>'+
  '</div></div>';
  h += '<div class="sec" style="margin-top:16px"><div class="sec-hd"><h2>'+esc(S.lang==='en'?'Available packages':'الباقات المتاحة')+'</h2></div></div>';
  h += D.packages.map(function(p){
    return '<div class="pkg"><div class="pcover" style="background:'+D.tones[p.tone].bg+'"><div class="art">'+coverArt(p.tone,p.tone).svg+'</div>'+
      '<span class="pk-tag">'+esc(p.best? (S.lang==='en'?'Best value':'الأكثر توفيرًا') : (S.lang==='en'?'Package':'باقة'))+'</span>'+
      '<span class="pk-t">'+esc(L(p.t))+'</span><span class="cover-scrim"></span></div>'+
      '<div class="pkg-b"><div class="pk-line"><div>'+money(p.price)+(p.old?'<span class="old num">'+p.old+'</span>':'')+'</div>'+
        '<span class="tiny">'+esc(p.courses+' '+(S.lang==='en'?'courses':'كورس'))+' · '+esc(S.lang==='en'?p.months+' months':'١٢ شهر')+'</span></div>'+
      '<ul>'+p.items.slice(0,3).map(function(it){ return '<li>'+icon('check',14,2.4)+esc(L(it))+'</li>'; }).join('')+'</ul>'+
      '<div class="row" style="gap:8px"><button class="btn btn-primary" style="flex:1" data-act="pkg-buy" data-id="'+p.id+'">'+esc(t('buyPkg'))+'</button>'+
      '<button class="btn btn-line" style="flex:0 0 auto" data-act="pkg-details" data-id="'+p.id+'">'+esc(t('details'))+'</button></div></div></div>';
  }).join('');
  h += '<div class="acad-foot"><span class="logo-tile"><img src="logo-mark.png" alt=""></span><b>'+esc(L(D.brand))+'</b><span>'+esc(t('academyFoot'))+'</span></div>';
  return h;
}, {title:['الباقات والعروض','Packages']});

document.addEventListener('click', function(e){
  var b = e.target.closest('[data-act="pkg-buy"]');
  if(b){
    var p = D.packages.filter(function(x){return x.id===b.dataset.id;})[0];
    sheet('<h3>'+esc(L(p.t))+'</h3><p class="muted" style="font-size:12.5px;margin-top:4px">'+esc(L(p.sub))+'</p>'+
      '<div class="row" style="justify-content:space-between;margin-top:14px"><span class="tiny">'+esc(S.lang==='en'?'Total':'الإجمالي')+'</span><b>'+money(p.price)+'</b></div>'+
      '<button class="btn btn-primary btn-block" style="margin-top:14px" data-act="pkg-confirm" data-id="'+p.id+'">'+esc(S.lang==='en'?'Pay':'ادفع')+' '+money(p.price)+'</button>');
  }
  if(e.target.closest('[data-act="pkg-confirm"]')){ closeSheet(); toast(S.lang==='en'?'Payment provider — coming soon':'بوابة الدفع — قريبًا'); }
  var d = e.target.closest('[data-act="pkg-details"]');
  if(d){
    var pk = D.packages.filter(function(x){return x.id===d.dataset.id;})[0];
    sheet('<h3>'+esc(L(pk.t))+'</h3><ul style="list-style:none;padding:0;margin:12px 0 0;display:flex;flex-direction:column;gap:8px">'+
      pk.items.map(function(it){ return '<li style="display:flex;gap:8px;align-items:center;font-size:13px">'+icon('check',15,2.4)+esc(L(it))+'</li>'; }).join('')+
      '</ul><div class="row" style="justify-content:space-between;margin-top:16px"><span class="tiny">'+esc(S.lang==='en'?'Total':'الإجمالي')+'</span><b>'+money(pk.price)+'</b></div>'+
      '<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="pkg-confirm" data-id="'+pk.id+'">'+esc(t('buyPkg'))+'</button>');
  }
});

route('/store', function(){
  var h = '<div class="store-hero"><span style="width:44px;height:44px;border-radius:14px;background:var(--accent-soft);color:var(--accent-deep);display:grid;place-items:center">'+icon('bag',20)+'</span>'+
    '<div><h2>'+esc(S.lang==='en'?'Academy store':'متجر الأكاديمية')+'</h2><p>'+esc(S.lang==='en'?'Books, summaries and study tools.':'كتب وملخصات وأدوات للمذاكرة.')+'</p></div>'+
    '<button class="icon-btn" data-act="cart" aria-label="'+esc(t('cart'))+'" style="margin-inline-start:auto">'+icon('bag',18)+(S.cart.length?'<span class="dot"></span>':'')+'</button></div>';
  h += '<div class="sec"><div class="sec-hd"><h2>'+esc(S.lang==='en'?'All products':'كل المنتجات')+'</h2><span class="sub num">'+D.products.length+'</span></div>'+
    '<div class="grid2">'+D.products.map(function(pr){
      return '<div class="prod"><div class="pcover" style="background:'+D.tones[pr.tone].bg+'"><div class="art">'+coverArt(pr.tone,pr.tone).svg+'</div>'+
        '<span class="cover-ic">'+icon(pr.icon,32,1.2)+'</span><span class="cover-scrim"></span>'+
        '<span class="ctag">'+esc(L(pr.kind))+'</span></div>'+
        '<div class="pd"><h4>'+esc(L(pr.t))+'</h4><div class="row">'+money(pr.price)+
        '<button class="btn btn-soft btn-sm" data-act="add-cart" data-id="'+pr.id+'">'+esc(t('addCart'))+'</button></div></div></div>';
    }).join('')+'</div></div>';
  return h;
}, {title:['المتجر','Store']});

document.addEventListener('click', function(e){
  if(e.target.closest('[data-act="cart"]')) openCart();
});
function openCart(){
  var items = S.cart.map(function(id){ return D.products.filter(function(p){return p.id===id;})[0]; }).filter(Boolean);
  var total = items.reduce(function(a,p){ return a+p.price; },0);
  sheet('<h3>'+esc(t('cart'))+'</h3>'+
    (items.length? items.map(function(p){
      return '<div class="cart-line"><span style="width:42px;height:42px;border-radius:11px;background:'+D.tones[p.tone].bg+';flex:0 0 auto"></span>'+
        '<div style="flex:1"><b style="font-size:12.5px;font-weight:700">'+esc(L(p.t))+'</b><div class="tiny">'+esc(L(p.kind))+'</div></div>'+money(p.price)+'</div>';
    }).join('') : '<p class="muted" style="font-size:12.5px;margin-top:6px">'+esc(S.lang==='en'?'Your cart is empty.':'السلة فاضية.')+'</p>')+
    (items.length? '<div class="row" style="justify-content:space-between;margin-top:14px"><span class="tiny">'+esc(t('total'))+'</span><b>'+money(total)+'</b></div>'+
      '<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="checkout">'+esc(t('checkout'))+'</button>' : ''));
}
document.addEventListener('click', function(e){
  if(e.target.closest('[data-act="checkout"]')){ toast(S.lang==='en'?'Checkout — coming soon':'إتمام الشراء — قريبًا'); }
});
