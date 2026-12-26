/* screens: courses, course, lesson, quiz */
function findCourse(id){ return D.courses.filter(function(c){return c.id===id;})[0]; }
window.findCourse = findCourse;

route('/courses', function(){
  var q = (S.q||'').toLowerCase();
  var list = D.courses.filter(function(c){
    var okF = S.filter==='all' || (S.lang==='en' ? L(c.tag).toLowerCase() : L(c.tag)) === S.filter;
    var okQ = !q || L(c.t).toLowerCase().indexOf(q)>=0 || L(c.sub).toLowerCase().indexOf(q)>=0;
    return okF && okQ;
  });
  if(S.sort==='top') list = list.slice().sort(function(a,b){return b.rating-a.rating;});
  if(S.sort==='low') list = list.slice().sort(function(a,b){return a.price-b.price;});
  var cats = ['all'].concat(D.courses.map(function(c){return L(c.tag);}).filter(function(v,i,a){return a.indexOf(v)===i;}));
  return '<div class="searchbar"><label class="search">'+icon('search',17)+
      '<input id="q" type="search" placeholder="'+esc(t('search'))+'" value="'+esc(S.q||'')+'" aria-label="'+esc(t('search'))+'"></label>'+
      '<button class="icon-btn" data-act="sort-sheet" aria-label="'+esc(t('sort'))+'">'+icon('sort',18)+'</button></div>'+
    '<div class="filters">'+cats.map(function(c){
      return '<button class="chip'+(S.filter===c?' on':'')+'" data-cat="'+esc(c)+'">'+esc(c==='all'?t('all'):c)+'</button>';
    }).join('')+'</div>'+
    '<div class="sortline"><span class="cnt"><span class="num">'+list.length+'</span> '+esc(t('results'))+'</span>'+
      '<span class="tiny">'+esc(S.sort==='new'?t('sortNew'):S.sort==='top'?t('sortTop'):t('sortLow'))+'</span></div>'+
    '<div class="sec" style="margin-top:10px">'+ (list.length? list.map(function(c){
      return '<button class="course-row" data-act="open-course" data-id="'+c.id+'">'+
        cover({tone:c.tone, v:c.tone, cls:'cover-4x3', icon:c.icon})+
        '<div class="cr-b"><h4>'+esc(L(c.t))+'</h4>'+
        '<div class="tiny" style="margin-top:2px">'+esc(L(c.sub))+'</div>'+
        '<div class="meta">'+stars(c.rating)+ (c.price? money(c.price) : '<span class="badge badge-ok">'+esc(S.lang==='en'?'Free':'مجاني')+'</span>')+'</div>'+
        '<div class="tiny" style="margin-top:4px">'+esc(c.lessons+' '+t('lessons')+' · '+c.hours+' '+(S.lang==='en'?'hrs':'ساعة'))+'</div>'+
        '</div></button>';
    }).join('') : '<div class="empty">'+esc(S.lang==='en'?'No courses match this filter.':'مفيش كورسات بالفلتر ده.')+'</div>') +'</div>';
}, {title:['الكورسات','Courses']});

document.addEventListener('click', function(e){
  var c = e.target.closest('[data-cat]');
  if(c){ S.filter = c.dataset.cat; saveState(); render(); }
  if(e.target.closest('[data-act="sort-sheet"]')){
    sheet('<h3>'+esc(t('sort'))+'</h3><div style="margin-top:12px;display:flex;flex-direction:column;gap:8px">'+
      [['new','sortNew'],['top','sortTop'],['low','sortLow']].map(function(o){
        return '<button class="opt'+(S.sort===o[0]?' on':'')+'" data-sort="'+o[0]+'"><span class="k">'+(S.sort===o[0]?'✓':'')+'</span>'+esc(t(o[1]))+'</button>';
      }).join('')+'</div>');
  }
  var s = e.target.closest('[data-sort]');
  if(s){ S.sort = s.dataset.sort; saveState(); closeSheet(); render(); }
});
document.addEventListener('input', function(e){
  if(e.target.id==='q'){ S.q = e.target.value; saveState(); var v=e.target.value, pos=v.length;
    render(); var el=document.getElementById('q'); if(el){ el.focus(); el.setSelectionRange(pos,pos); } }
});

route('/course', function(id){
  var c = findCourse(id) || D.courses[0];
  var tc = D.teachers.filter(function(x){return x.id===c.teacher;})[0] || D.teachers[0];
  var openIdx = S.openChapter||0;
  var h = '<div class="course-hero grain"><div class="art">'+coverArt(c.tone,c.tone).svg+'</div><span class="hero-ic">'+icon(c.icon,120,0.9)+'</span><div class="ch-in">'+
    '<span class="ctag">'+esc(L(c.tag))+'</span>'+
    '<h1>'+esc(L(c.t))+'</h1>'+
    '<div class="ch-meta"><span>'+stars(c.rating,c.reviews)+'</span><span>'+icon('users',13)+'<span class="num">'+c.students.toLocaleString('en-US')+'</span> '+esc(t('students'))+'</span>'+
      '<span>'+icon('play',13)+'<span class="num">'+c.lessons+'</span> '+esc(t('lessons'))+'</span><span>'+icon('clock',13)+'<span class="num">'+c.hours+'</span> '+(S.lang==='en'?'hrs':'ساعة')+'</span></div>'+
  '</div></div>';

  h += '<button class="teacher-line" data-act="open-teacher" data-id="'+tc.id+'" style="width:100%;text-align:start">'+avatar(tc.av,46,tc.verified)+
    '<div style="flex:1"><b>'+esc(L(tc.name))+'</b><span>'+esc(L(tc.spec))+'</span></div>'+chev(16)+'</button>'+
    '<hr class="hr" style="margin:0 16px">';

  h += '<div class="sec" style="margin-top:14px"><div class="sec-hd"><h2>'+esc(t('chapters'))+'</h2><span class="sub num">'+c.lessons+' '+esc(t('lessons'))+'</span></div>';
  (c.chapters||[]).forEach(function(ch, i){
    var locked = !c.enrolled;
    var open = i===openIdx && !locked;
    h += '<div class="chap'+(open?' open':'')+'"><button class="chap-hd" data-chapter="'+i+'">'+
      '<span class="chap-n num">'+(i+1)+'</span><span class="chap-t"><b>'+esc(L(ch.t))+'</b><span>'+ch.lessons.length+' '+esc(t('lessons'))+' · '+ch.lessons.reduce(function(a,l){return a+parseInt(l.d,10);},0)+' '+(S.lang==='en'?'min':'دقيقة')+'</span></span>'+
      (locked? '<span class="badge badge-lock">'+icon('lock',11,2)+'</span>' : '<span class="chev-ind'+(open?' open':'')+'">'+chev(16)+'</span>')+
    '</button>';
    if(open){
      h += '<div class="lessons">'+ch.lessons.map(function(l, j){
        return '<button class="lesson-row'+(locked?' locked':'')+(l.done?' done':'')+'" data-act="open-lesson" data-id="'+c.id+'" data-n="'+(j+1)+'">'+
          '<span class="ln">'+(l.done?icon('check',13,2.4):'<span class="num">'+(j+1)+'</span>')+'</span>'+
          '<span class="lt">'+esc(L(l.t))+'</span><span class="ld num">'+l.d+'</span>'+
          (locked?icon('lock',13,2):'')+'</button>';
      }).join('')+'</div>';
    }
    h += '</div>';
  });
  if(!c.enrolled) h += '<div class="tiny" style="text-align:center;margin-top:6px">'+esc(S.lang==='en'?'Subscribe to unlock all chapters and the lesson player.':'اشترك لفتح كل الشابترات والمشغّل.')+'</div>';
  h += '</div>';

  h += '<div class="sec"><div class="card pad"><div class="row" style="justify-content:space-between"><b style="font-size:14px">'+esc(S.lang==='en'?'Students’ rating':'تقييم الطلاب')+'</b>'+stars(c.rating,c.reviews)+'</div>'+
    '<div class="bar" style="margin-top:10px"><i style="width:'+Math.round(c.rating/5*100)+'%"></i></div>'+
    '<div class="tiny" style="margin-top:8px">'+esc(S.lang==='en'?'Based on '+c.reviews+' reviews':'بناءً على '+c.reviews+' تقييم')+'</div></div></div>';

  h += '<div class="buybar"><div class="pcol">'+(c.enrolled
      ? '<b style="color:var(--ok);font-size:15px">'+esc(t('subscribed'))+'</b><span>'+Math.round(c.progress*100)+'% '+(S.lang==='en'?'complete':'مكتمل')+'</span>'
      : (c.price? '<b>'+c.price.toLocaleString('en-US')+' <span style="font-size:11px;color:var(--ink-3)">'+(S.lang==='en'?'EGP':'ج.م')+'</span></b>'+ (c.old?'<span style="text-decoration:line-through;font-size:11px">'+c.old+'</span>':'<span>'+esc(S.lang==='en'?'one-time':'دفعة واحدة')+'</span>')
        : '<b>'+esc(S.lang==='en'?'Free':'مجاني')+'</b><span>'+esc(S.lang==='en'?'no card needed':'من غير بطاقة'))+'</span>')+'</div>'+
    (c.enrolled
      ? '<button class="btn btn-primary" data-act="open-lesson" data-id="'+c.id+'" data-n="3">'+esc(S.lang==='en'?'Continue':'كمّل')+'</button>'
      : '<button class="btn btn-primary" data-act="subscribe" data-id="'+c.id+'">'+esc(c.price?t('subscribe'):t('free'))+'</button>')+'</div><div style="height:112px"></div>';
  return h;
}, {title:['صفحة الكورس','Course']});

document.addEventListener('click', function(e){
  var ch = e.target.closest('[data-chapter]');
  if(ch){ S.openChapter = parseInt(ch.dataset.chapter,10); saveState(); render(); }
  var sub = e.target.closest('[data-act="subscribe"]');
  if(sub){
    var c = findCourse(sub.dataset.id);
    sheet('<h3>'+esc(L(c.t))+'</h3><p class="muted" style="font-size:12.5px;margin-top:4px">'+esc(S.lang==='en'?'One payment, access for 12 months.':'دفعة واحدة، والوصول ١٢ شهر.')+'</p>'+
      '<div class="row" style="justify-content:space-between;margin-top:14px"><span class="tiny">'+esc(S.lang==='en'?'Total':'الإجمالي')+'</span><b>'+money(c.price)+'</b></div>'+
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">'+
        ['Visa / Mastercard','Vodafone Cash','InstaPay','Fawry'].map(function(m){
          return '<button class="opt" data-act="pay-method" data-m="'+esc(m)+'"><span class="k">'+icon('wallet',14)+'</span>'+esc(m)+'</button>';
        }).join('')+'</div>'+
      '<button class="btn btn-primary btn-block" style="margin-top:14px" data-act="pay-now" data-id="'+c.id+'">'+esc(S.lang==='en'?'Pay':'ادفع')+' '+money(c.price)+'</button>');
  }
  if(e.target.closest('[data-act="pay-method"]')) toast(S.lang==='en'?'Payment provider — coming soon':'بوابة الدفع — قريبًا');
  var pay = e.target.closest('[data-act="pay-now"]');
  if(pay){
    var cc = findCourse(pay.dataset.id); cc.enrolled = true; cc.progress = cc.progress||0.02; saveState(); closeSheet();
    toast(S.lang==='en'?'Subscription activated (demo)':'تم تفعيل الاشتراك (تجريبي)'); render();
  }
  var ls = e.target.closest('[data-act="open-lesson"]');
  if(ls){ go('/lesson/'+ls.dataset.id+'/'+(ls.dataset.n||1)); }
});

/* ---------------- lesson ---------------- */
route('/lesson', function(id, n){
  var c = findCourse(id) || D.courses[0];
  var idx = parseInt(n||1,10);
  var ch = (c.chapters&&c.chapters[0]) || {t:['الفصل الأول','Chapter 1'], lessons:[]};
  var lesson = (ch.lessons[idx-1]) || {t:['الدرس','Lesson'], d:'14:20'};
  var nextL = ch.lessons[idx] || null;
  window.__afterRender = function(){ wireSlider(); };
  var h = '<div class="player"><div class="p-art">'+coverArt(c.tone,c.tone).svg+'</div>'+
    '<button class="p-play" data-act="play" aria-label="'+esc(S.lang==='en'?'Play':'تشغيل')+'">'+icon('play',22)+'</button>'+
    '<div class="p-bar"><span class="num">04:12</span><div class="bar"><i style="width:31%"></i></div><span class="num">'+lesson.d+'</span></div></div>';

  h += '<div class="lesson-head"><div class="crumb">'+esc(L(ch.t))+' · '+esc(S.lang==='en'?'Lesson ':'الدرس ')+idx+'</div>'+
    '<h1>'+esc(L(lesson.t))+'</h1></div>';

  h += '<div class="next-card"><span class="ni" style="width:38px;height:38px;border-radius:12px;background:var(--accent-soft);color:var(--accent-deep);display:grid;place-items:center">'+icon('play',17)+'</span>'+
    '<div class="nx"><span>'+esc(t('nextLesson'))+'</span><b>'+esc(nextL?L(nextL.t):(S.lang==='en'?'No more lessons in this chapter yet':'مفيش دروس تانية في الشابتر ده'))+'</b></div>'+
    (nextL?'<button class="btn btn-soft btn-sm" data-act="open-lesson" data-id="'+c.id+'" data-n="'+(idx+1)+'">'+esc(t('next'))+'</button>':'')+'</div>';

  h += '<div class="slider"><div class="slider-hd"><h3>'+esc(S.lang==='en'?'Lesson extras':'إضافات الدرس')+'</h3><span class="tiny">'+esc(S.lang==='en'?'swipe':'اسحب')+'</span></div>'+
    '<div class="slides" id="slides">'+
      '<div class="slide"><div class="panel"><h4>'+esc(t('attachments'))+'</h4>'+
        [['ملخص الدرس — PDF','1.8 MB'],['ورقة مسائل — PDF','640 KB'],['شرح مكتوب — DOCX','120 KB']].map(function(f){
          return '<div class="att"><span class="fi">'+icon('note',15)+'</span><b>'+esc(f[0])+'</b><span class="tiny num">'+f[1]+'</span>'+icon('download',15)+'</div>';
        }).join('')+'</div></div>'+
      '<div class="slide"><div class="panel"><h4>'+esc(t('quiz'))+'</h4>'+
        '<p class="tiny" style="margin-bottom:10px">'+esc(S.lang==='en'?'5 questions on current electricity.':'٥ أسئلة على الكهربية التيارية.')+'</p>'+
        '<button class="btn btn-primary btn-block btn-sm" data-act="start-quiz">'+esc(t('startQuiz'))+'</button></div></div>'+
      '<div class="slide"><div class="panel"><h4>'+esc(t('notes'))+'</h4>'+
        '<textarea class="inp" style="height:92px;padding:10px;resize:none" placeholder="'+esc(S.lang==='en'?'Write a note on this lesson…':'اكتب ملاحظة على الدرس…')+'"></textarea>'+
        '<button class="btn btn-line btn-block btn-sm" style="margin-top:8px" data-act="save-note">'+esc(S.lang==='en'?'Save note':'احفظ الملاحظة')+'</button></div></div>'+
      '<div class="slide"><div class="panel"><h4>'+esc(t('rate'))+'</h4>'+
        '<div class="rate-stars">'+[1,2,3,4,5].map(function(i){return '<button data-star="'+i+'" aria-label="'+i+'">'+icon('star',26)+'</button>';}).join('')+'</div>'+
        '<p class="tiny" style="text-align:center;margin-top:6px">'+esc(S.lang==='en'?'Your rating helps other students.':'تقييمك بيساعد طلاب تانيين.')+'</p></div></div>'+
      '<div class="slide"><div class="panel"><h4>'+esc(t('support'))+'</h4>'+
        '<p class="tiny" style="margin-bottom:10px">'+esc(S.lang==='en'?'Stuck on something in this lesson? Message the support team.':'واقف في حاجة في الدرس؟ كلّم فريق الدعم.')+'</p>'+
        '<button class="btn btn-soft btn-block btn-sm" data-act="nav" data-to="/support">'+esc(t('supportTitle'))+'</button></div></div>'+
    '</div><div class="dots" id="dots">'+[0,1,2,3,4].map(function(i){return '<i'+(i===0?' class="on"':'')+'></i>';}).join('')+'</div></div>';
  return h;
}, {title:['مشغل الدرس','Lesson'], noTab:false});

function wireSlider(){
  var s = document.getElementById('slides'); if(!s) return;
  var dots = document.getElementById('dots');
  var slides = [].slice.call(s.children);
  function idx(){
    var mid = s.getBoundingClientRect().left + s.clientWidth/2, best=0, bd=1e9;
    slides.forEach(function(el,i){
      var r = el.getBoundingClientRect(), c = r.left + r.width/2, d = Math.abs(c-mid);
      if(d<bd){ bd=d; best=i; }
    });
    return best;
  }
  function paint(){ var i = idx(); if(dots) [].forEach.call(dots.children, function(d,k){ d.className = k===i ? 'on' : ''; }); }
  s.addEventListener('scroll', function(){ window.requestAnimationFrame(paint); }, {passive:true});
  if(dots) [].forEach.call(dots.children, function(d,k){
    d.addEventListener('click', function(){ if(slides[k]) slides[k].scrollIntoView({behavior:'smooth', inline:'center', block:'nearest'}); });
  });
  s.scrollLeft = 0; setTimeout(paint, 80);
}

document.addEventListener('click', function(e){
  if(e.target.closest('[data-act="play"]')) toast(S.lang==='en'?'Video player — demo placeholder':'مشغّل الفيديو — تجريبي');
  if(e.target.closest('[data-act="start-quiz"]')){ S.quiz={i:0,ans:[],done:false}; saveState(); go('/quiz/c1'); }
  if(e.target.closest('[data-act="save-note"]')) toast(S.lang==='en'?'Note saved on this device':'الملاحظة اتحفظت على الجهاز');
  var st = e.target.closest('[data-star]');
  if(st){ S.rated = parseInt(st.dataset.star,10); saveState();
    [].forEach.call(st.parentNode.children, function(b,k){ b.classList.toggle('on', k < S.rated); });
    toast(S.lang==='en'?'Thanks for rating':'شكرًا على تقييمك');
  }
});

/* ---------------- quiz ---------------- */
route('/quiz', function(){
  var q = D.quiz, st = S.quiz||{i:0,ans:[],done:false};
  if(st.done){
    var correct = q.qs.reduce(function(a,qq,i){ return a + (st.ans[i]===qq.a?1:0); }, 0);
    var pct = Math.round(correct/q.qs.length*100);
    var circ = 2*Math.PI*58;
    return '<div class="result fade-in"><div class="ring"><svg width="132" height="132"><circle cx="66" cy="66" r="58" stroke="var(--line)" stroke-width="9" fill="none"/><circle cx="66" cy="66" r="58" stroke="var(--accent)" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="'+circ+'" stroke-dashoffset="'+(circ*(1-pct/100))+'"/></svg>'+
      '<div><b class="num">'+correct+'/'+q.qs.length+'</b><span>'+esc(t('score'))+'</span></div></div>'+
      '<h2 style="font-size:19px;font-weight:800">'+esc(pct>=60 ? (S.lang==='en'?'Well done':'برافو عليك') : (S.lang==='en'?'Almost there':'قريب أوي'))+'</h2>'+
      '<p class="muted" style="font-size:12.5px;margin-top:4px">'+esc(L(q.course))+'</p>'+
      '<div style="display:flex;gap:8px;margin-top:16px"><button class="btn btn-line" style="flex:1" data-act="quiz-again">'+esc(t('retry'))+'</button>'+
      '<button class="btn btn-primary" style="flex:1" data-act="quiz-review">'+esc(t('review'))+'</button></div></div>'+
      '<div class="review" id="review" style="display:none">'+q.qs.map(function(qq,i){
        var ok = st.ans[i]===qq.a;
        return '<div class="rev"><div class="rq">'+esc(L(qq.q))+'</div>'+
          '<div class="ra">'+ (ok? '<span class="badge badge-ok">'+esc(t('correct'))+'</span>' : '<span class="badge" style="background:rgba(180,72,58,.12);color:#B4483A">'+esc(t('wrong'))+'</span>')+
          '<span>'+esc(L(qq.o[qq.a]))+'</span></div>'+
          '<div class="ex">'+esc(L(qq.e))+'</div></div>';
      }).join('')+'</div>';
  }
  var cur = q.qs[st.i];
  return '<div class="q-head"><div class="qt"><div class="qn num">'+esc(t('question'))+' '+(st.i+1)+' '+esc(t('of'))+' '+q.qs.length+'</div>'+
    '<div class="q-prog"><i style="width:'+Math.round((st.i)/q.qs.length*100)+'%"></i></div></div></div>'+
    '<div class="q-card fade-in"><div class="qtext">'+esc(L(cur.q))+'</div><div class="opts">'+
      cur.o.map(function(o,i){
        var picked = st.ans[st.i]===i;
        return '<button class="opt'+(picked?' on':'')+'" data-opt="'+i+'"><span class="k">'+(['أ','ب','ج','د'][i]||i+1)+'</span>'+esc(L(o))+'</button>';
      }).join('')+'</div></div>'+
    '<div class="q-foot"><button class="btn btn-line" style="flex:0 0 96px" data-act="quiz-prev"'+(st.i===0?' disabled':'')+'>'+esc(t('prev'))+'</button>'+
      '<button class="btn btn-primary" style="flex:1" data-act="quiz-next">'+esc(st.i===q.qs.length-1?t('finish'):t('next'))+'</button></div>';
}, {title:['الكويز','Quiz']});

document.addEventListener('click', function(e){
  var o = e.target.closest('[data-opt]');
  if(o){ S.quiz.ans[S.quiz.i] = parseInt(o.dataset.opt,10); saveState(); render(); }
  if(e.target.closest('[data-act="quiz-next"]')){
    if(S.quiz.ans[S.quiz.i]===undefined){ toast(S.lang==='en'?'Pick an answer first':'اختار إجابة الأول'); return; }
    if(S.quiz.i === D.quiz.qs.length-1){ S.quiz.done = true; } else { S.quiz.i++; }
    saveState(); render();
  }
  if(e.target.closest('[data-act="quiz-prev"]')){ if(S.quiz.i>0){ S.quiz.i--; saveState(); render(); } }
  if(e.target.closest('[data-act="quiz-again"]')){ S.quiz={i:0,ans:[],done:false}; saveState(); render(); }
  if(e.target.closest('[data-act="quiz-review"]')){ var r=document.getElementById('review'); if(r){ r.style.display='block'; r.scrollIntoView({behavior:'smooth',block:'start'}); } }
});
