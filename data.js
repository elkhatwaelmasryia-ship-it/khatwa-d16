/* Khatwa d16 — content (demo data, realistic) */
window.D = {
  brand:['الخطوة أكاديمي','Khatwa Academy'],
  me:{ name:['أحمد محمود','Ahmed Mahmoud'], phone:'0101 234 5678', points:365, hours:42, streak:6,
       plan:['طالب — الثالث الثانوي','Student — Grade 12'], balance:250 },

  tones:[
    {bg:'linear-gradient(150deg,#D2764F,#9C4A2C 62%,#7C341D)', ink:'#F7E6DA'},
    {bg:'linear-gradient(150deg,#C05F3C,#8E3F23 60%,#6F2E19)', ink:'#F7E6DA'},
    {bg:'linear-gradient(150deg,#B4703A,#8A4A25 60%,#5E3118)', ink:'#F8EADA'},
    {bg:'linear-gradient(150deg,#A5896A,#7A5E43 60%,#513C29)', ink:'#F6EADD'},
    {bg:'linear-gradient(150deg,#9C8A7A,#6E5A4A 60%,#463529)', ink:'#F7EDE2'},
    {bg:'linear-gradient(150deg,#8E6B4A,#5E422C 60%,#3A2318)', ink:'#F7EADB'}
  ],

  teachers:[
    {id:'t1', name:['أ. كريم عبد الله','Karim Abdallah'], spec:['فيزياء — الثانوية العامة','Physics — Secondary'], av:'m1',
     rating:4.9, students:2480, courses:4, verified:true,
     bio:['مدرس فيزياء بخبرة ١٤ سنة، خرّيج كلية العلوم جامعة القاهرة، بيدرّس منهج الثانوية العامة بنظام الفهم قبل الحفظ.','Physics teacher with 14 years of experience, Cairo University graduate, teaching the national curriculum with understanding before memorising.']},
    {id:'t2', name:['د. منى السيد','Dr. Mona Elsayed'], spec:['تشريح وفسيولوجي — تمريض','Anatomy & Physiology — Nursing'], av:'f1',
     rating:4.8, students:1920, courses:3, verified:true,
     bio:['دكتوراه تمريض باطني، ١١ سنة تدريس بكليات التمريض، تركيز على الربط الإكلينيكي وحالات حقيقية.','PhD in medical nursing, 11 years teaching in nursing faculties, focused on clinical links and real cases.']},
    {id:'t3', name:['د. هبة مصطفى','Dr. Heba Mostafa'], spec:['كيمياء عضوية','Organic Chemistry'], av:'f2',
     rating:4.7, students:1340, courses:2, verified:true,
     bio:['ماجستير كيمياء عضوية، بتشرح التفاعلات بالرسم خطوة بخطوة وبأمثلة من الامتحانات السابقة.','MSc in organic chemistry, explains reactions step by step with past-exam examples.']},
    {id:'t4', name:['م. أحمد فتحي','Ahmed Fathy'], spec:['برمجة — Python وعلوم بيانات','Programming — Python & Data'], av:'m2',
     rating:4.9, students:3110, courses:5, verified:true,
     bio:['مهندس برمجيات، ٨ سنين شغل عملي، بيدرّس البرمجة من الصفر بمشاريع صغيرة بعد كل وحدة.','Software engineer with 8 years of practice, teaches programming from zero with a small project after each unit.']},
    {id:'t5', name:['أ. ياسمين فؤاد','Yasmin Fouad'], spec:['رياضيات — تفاضل وتكامل','Math — Calculus'], av:'f3',
     rating:4.6, students:980, courses:2, verified:false,
     bio:['مدرّسة رياضيات للثانوية، بتبدأ من الأساسيات وتوصل لحل الامتحان كامل في وقت محدد.','Secondary maths teacher, starts from basics and builds to full exam solving under time.']},
    {id:'t6', name:['أ. نورا عبد الرحمن','Nora Abdelrahman'], spec:['لغة إنجليزية — قواعد وقطع','English — Grammar & Reading'], av:'f4',
     rating:4.8, students:1560, courses:3, verified:true,
     bio:['مدرّسة إنجليزي، خرّيجة آداب قسم لغة إنجليزية، بتركّز على القطعة والترجمة ومهارات الامتحان.','English teacher, Faculty of Arts graduate, focused on comprehension, translation and exam skills.']},
    {id:'t7', name:['د. مصطفى شاكر','Dr. Mostafa Shaker'], spec:['علم الأدوية — تمريض','Pharmacology — Nursing'], av:'m3',
     rating:4.7, students:760, courses:1, verified:true,
     bio:['صيدلي إكلينيكي ومحاضر علم أدوية، بشرح الجرعات والتفاعلات الدوائية بالأمثلة.','Clinical pharmacist and pharmacology lecturer, covers dosages and drug interactions with examples.']},
    {id:'t8', name:['م. طارق سليم','Tarek Selim'], spec:['ذكاء اصطناعي وتعلّم آلي','AI & Machine Learning'], av:'m4',
     rating:4.9, students:640, courses:1, verified:false,
     bio:['مهندس تعلّم آلي، بيشرح الموديلات بأمثلة عملية على بيانات حقيقية.','Machine learning engineer, explains models with hands-on examples on real data.']}
  ],

  courses:[
    {id:'c1', tone:0, icon:'atom', teacher:'t1', rating:4.9, reviews:214, students:1850, lessons:24, hours:13,
     t:['الفيزياء — الثالث الثانوي','Physics — Grade 12'], sub:['منهج كامل + حل امتحانات','Full curriculum + exam solving'],
     tag:['ثانوي','Secondary'], price:450, old:600, enrolled:true, progress:.62, lastLesson:['الكهربية التيارية — قانون أوم','Current electricity — Ohm’s law'],
     chapters:[
      {t:['الكهربية التيارية','Current electricity'], lessons:[
        {t:['التيار الكهربي وقانون أوم','Electric current and Ohm’s law'], d:'14:20', done:true},
        {t:['توصيل المقاومات على التوالي والتوازي','Resistors in series and parallel'], d:'18:05', done:true},
        {t:['الدوائر الكهربية وحل مسائل','Circuits and problem solving'], d:'21:40', done:true},
        {t:['كثّف المواسع وشحنها','Capacitors and charging'], d:'16:12', done:false}]},
      {t:['الفيزياء الحديثة','Modern physics'], lessons:[
        {t:['الكوانتم وفرض بلانك','Quantum and Planck’s hypothesis'], d:'19:30', done:false},
        {t:['الظاهرة الكهروضوئية','Photoelectric effect'], d:'17:45', done:false},
        {t:['طيف ذرة الهيدروجين','Hydrogen spectrum'], d:'15:10', done:false}]},
      {t:['الحركة الدورانية','Rotational motion'], lessons:[
        {t:['العزم ومركز الكتلة','Torque and centre of mass'], d:'20:15', done:false},
        {t:['الزخم الزاوي','Angular momentum'], d:'18:50', done:false}]}
     ]},
    {id:'c2', tone:1, icon:'heart', teacher:'t2', rating:4.8, reviews:168, students:1920, lessons:32, hours:18,
     t:['تشريح ووظائف أعضاء','Anatomy & Organ Function'], sub:['تمريض — الترم الأول','Nursing — Term 1'],
     tag:['تمريض','Nursing'], price:620, old:0, enrolled:true, progress:.28, lastLesson:['الدورة الدموية — القلب','Circulation — the heart'],
     chapters:[
      {t:['الجهاز الدوري','Circulatory system'], lessons:[
        {t:['تشريح القلب وحجراته','Heart anatomy and chambers'], d:'22:10', done:true},
        {t:['الدورة الدموية الصغرى والكبرى','Pulmonary and systemic circulation'], d:'19:25', done:true},
        {t:['ضغط الدم وتنظيمه','Blood pressure and regulation'], d:'17:40', done:false}]},
      {t:['الجهاز التنفسي','Respiratory system'], lessons:[
        {t:['المجاري الهوائية والرئتان','Airways and lungs'], d:'20:05', done:false},
        {t:['تبادل الغازات','Gas exchange'], d:'16:35', done:false}]},
      {t:['الجهاز العصبي','Nervous system'], lessons:[
        {t:['الخلية العصبية والنقل العصبي','Neuron and neural transmission'], d:'23:15', done:false},
        {t:['المخ والحبل الشوكي','Brain and spinal cord'], d:'18:00', done:false}]}
     ]},
    {id:'c3', tone:2, icon:'flask', teacher:'t3', rating:4.7, reviews:96, students:1340, lessons:18, hours:9,
     t:['كيمياء عضوية','Organic Chemistry'], sub:['الثالث الثانوي — منهج كامل','Grade 12 — full curriculum'],
     tag:['ثانوي','Secondary'], price:380, old:480, enrolled:false, progress:0},
    {id:'c4', tone:3, icon:'code', teacher:'t4', rating:4.9, reviews:302, students:3110, lessons:26, hours:15,
     t:['أساسيات البرمجة بـ Python','Programming Basics with Python'], sub:['من الصفر لمشروع كامل','From zero to a full project'],
     tag:['برمجة','Programming'], price:550, old:700, enrolled:false, progress:0},
    {id:'c5', tone:4, icon:'globe', teacher:'t6', rating:4.8, reviews:141, students:1560, lessons:20, hours:11,
     t:['اللغة الإنجليزية — قواعد وقطع','English — Grammar & Reading'], sub:['الثالث الثانوي','Grade 12'],
     tag:['لغات','Languages'], price:300, old:0, enrolled:false, progress:0},
    {id:'c6', tone:5, icon:'calc', teacher:'t5', rating:4.6, reviews:78, students:980, lessons:22, hours:12,
     t:['الرياضيات — تفاضل وتكامل','Mathematics — Calculus'], sub:['شرح وحل مسائل','Lessons and problem solving'],
     tag:['ثانوي','Secondary'], price:420, old:520, enrolled:false, progress:0},
    {id:'c7', tone:0, icon:'chip', teacher:'t8', rating:4.9, reviews:54, students:640, lessons:16, hours:10,
     t:['مقدمة في الذكاء الاصطناعي','Introduction to Artificial Intelligence'], sub:['تعلّم آلي عملي','Hands-on machine learning'],
     tag:['برمجة','Programming'], price:600, old:0, enrolled:false, progress:0},
    {id:'c8', tone:1, icon:'pill', teacher:'t7', rating:4.7, reviews:39, students:760, lessons:14, hours:8,
     t:['علم الأدوية','Pharmacology'], sub:['تمريض — الترم الثاني','Nursing — Term 2'],
     tag:['تمريض','Nursing'], price:480, old:0, enrolled:false, progress:0},
    {id:'c9', tone:2, icon:'book', teacher:'t2', rating:4.8, reviews:212, students:2240, lessons:8, hours:4,
     t:['مهارات الدراسة والتنظيم','Study & Organisation Skills'], sub:['كورس مجاني لكل الطلاب','Free course for all students'],
     tag:['مجاني','Free'], price:0, old:0, enrolled:false, progress:0}
  ],

  packages:[
    {id:'p1', tone:1, t:['باقة الثانوية الشاملة','Complete Secondary Package'], sub:['٥ كورسات + حل امتحانات','5 courses + exam solving'],
     courses:5, price:1450, old:1900, months:12, best:true,
     items:[['فيزياء — منهج كامل','Physics — full curriculum'],['كيمياء عضوية','Organic chemistry'],['رياضيات — تفاضل وتكامل','Mathematics — calculus'],['إنجليزي — قواعد وقطع','English — grammar & reading'],['مهارات الدراسة (مجاني)','Study skills (free)']]},
    {id:'p2', tone:3, t:['باقة التمريض','Nursing Package'], sub:['٤ كورسات ترم أول وتاني','4 courses, terms 1 & 2'],
     courses:4, price:1890, old:2380, months:12, best:false,
     items:[['تشريح ووظائف أعضاء','Anatomy & organ function'],['فسيولوجي','Physiology'],['علم الأدوية','Pharmacology'],['مهارات التمريض الإكلينيكي','Clinical nursing skills']]},
    {id:'p3', tone:5, t:['باقة البرمجة','Programming Package'], sub:['٣ كورسات من الصفر','3 courses from zero'],
     courses:3, price:1200, old:1550, months:9, best:false,
     items:[['أساسيات Python','Python basics'],['قواعد البيانات','Databases'],['مقدمة في الذكاء الاصطناعي','Intro to AI']]}
  ],

  products:[
    {id:'s1', tone:2, icon:'book', t:['كتاب الفيزياء الشامل','Physics Master Book'], price:180, kind:['كتاب','Book']},
    {id:'s2', tone:4, icon:'notebook', t:['ملخص التشريح — ١٢٠ صفحة','Anatomy Summary — 120 pages'], price:120, kind:['ملخص','Summary']},
    {id:'s3', tone:1, icon:'shirt', t:['تيشيرت الخطوة أكاديمي','Khatwa Academy T-shirt'], price:250, kind:['ملابس','Apparel']},
    {id:'s4', tone:5, icon:'case', t:['حافظة أقلام جلد','Leather Pen Case'], price:90, kind:['أدوات','Stationery']},
    {id:'s5', tone:3, icon:'notebook', t:['نوتبوك سلك ٢٠٠ ورقة','Spiral Notebook 200 pages'], price:70, kind:['أدوات','Stationery']},
    {id:'s6', tone:0, icon:'flask', t:['طقم تجارب كيمياء مصغّر','Mini Chemistry Lab Kit'], price:340, kind:['معمل','Lab']}
  ],

  notifs:[
    {icon:'play', t:['درس جديد في الفيزياء','New lesson in Physics'], d:['الكهربية التيارية — الدرس الرابع متاح الآن.','Current electricity — lesson 4 is now available.'], time:['منذ ساعتين','2h ago']},
    {icon:'tag', t:['خصم ٢٥٪ على باقة الثانوية','25% off the Secondary package'], d:['العرض ساري لحد ٣١ ديسمبر.','Offer valid until 31 December.'], time:['أمس','Yesterday']},
    {icon:'star', t:['تقييمك اتحفظ','Your rating was saved'], d:['شكرًا لتقييم درس الحركة الدورانية.','Thanks for rating the rotational motion lesson.'], time:['منذ ٣ أيام','3 days ago']}
  ],

  quiz:{course:['الفيزياء — الكهربية التيارية','Physics — Current electricity'],
    qs:[
     {q:['الوحدة المستخدمة لقياس المقاومة الكهربية هي:','The unit used to measure electrical resistance is:'],
      o:[['الأوم','Ohm'],['الفولت','Volt'],['الأمبير','Ampere'],['الواط','Watt']], a:0,
      e:['المقاومة تُقاس بالأوم (Ω)، والفولت للجهد والأمبير للتيار.','Resistance is measured in ohms (Ω); volts measure potential difference and amperes measure current.']},
     {q:['لو زادت مقاومة موصل للضعف مع ثبات الجهد، شدة التيار:','If a conductor’s resistance doubles at constant voltage, the current:'],
      o:[['تقل للنصف','Halves'],['تزيد للضعف','Doubles'],['تفضل ثابتة','Stays the same'],['تبقى صفر','Becomes zero']], a:0,
      e:['من قانون أوم I = V/R، التيار يتناسب عكسيًا مع المقاومة.','From Ohm’s law I = V/R, current is inversely proportional to resistance.']},
     {q:['توصيل مقاومتين ٢ أوم و٤ أوم على التوالي يعطي مقاومة كلية:','Two resistors of 2Ω and 4Ω in series give a total resistance of:'],
      o:[['٦ أوم','6Ω'],['٢ أوم','2Ω'],['١.٣ أوم','1.3Ω'],['٨ أوم','8Ω']], a:0,
      e:['في التوالي نجمع المقاومات مباشرة: ٢ + ٤ = ٦ أوم.','In series resistances add directly: 2 + 4 = 6Ω.']},
     {q:['أي العوامل التالية يزيد مقاومة سلك معدني؟','Which of these increases a metal wire’s resistance?'],
      o:[['زيادة الطول','Increasing its length'],['زيادة مساحة المقطع','Increasing its cross-section'],['تبريد السلك','Cooling the wire'],['تقليل الطول','Reducing its length']], a:0,
      e:['المقاومة تتناسب طرديًا مع الطول وعكسيًا مع مساحة المقطع.','Resistance is proportional to length and inversely proportional to cross-sectional area.']},
     {q:['وحدة قياس القدرة الكهربية هي:','The unit of electrical power is:'],
      o:[['الواط','Watt'],['الجول','Joule'],['الكولوم','Coulomb'],['الأوم','Ohm']], a:0,
      e:['القدرة تُقاس بالواط، والجول وحدة طاقة.','Power is measured in watts; the joule is a unit of energy.']}
    ]},

  admin:{rev:[148500,132000,167300,151900,178400,192750],
    months:['يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
    students:[
      {n:'أحمد محمود', g:'الثالث الثانوي', c:'الفيزياء', s:'نشط', p:'٦٢٪'},
      {n:'منة الله سامي', g:'تمريض — ترم ١', c:'التشريح', s:'نشط', p:'٤٥٪'},
      {n:'يوسف عادل', g:'الثالث الثانوي', c:'كيمياء عضوية', s:'جديد', p:'٨٪'},
      {n:'سلمى خالد', g:'تمريض — ترم ٢', c:'علم الأدوية', s:'متوقف', p:'٢١٪'},
      {n:'مروان حاتم', g:'الثالث الثانوي', c:'الرياضيات', s:'نشط', p:'٧٤٪'}
    ]},

  faq:[
    {q:['إزاي ألغي الاشتراك؟','How do I cancel a subscription?'], a:['الاشتراك بيتلغي من الحساب ← الاشتراكات، وبيفضل شغال لحد آخر المدة المدفوعة.','Cancel from Account → Subscriptions; access continues until the paid period ends.']},
    {q:['الدفع مش راضي يعدّي، أعمل إيه؟','My payment keeps failing, what should I do?'], a:['جرّب طريقة دفع تانية (فودافون كاش أو إنستاباي)، ولو المشكلة مستمرة كلّم الدعم على واتساب.','Try another method (Vodafone Cash or InstaPay). If it persists, message support on WhatsApp.']},
    {q:['الشهادة بتطلع إمتى؟','When is the certificate issued?'], a:['بعد إتمام ١٠٠٪ من دروس الكورس ونجاح الكويزات النهائية.','After completing 100% of lessons and passing the final quizzes.']}
  ],

  i18n:{
    home:['الرئيسية','Home'], courses:['الكورسات','Courses'], store:['المتجر','Store'], account:['حسابي','Account'],
    assistant:['المساعد','Assistant'], teachers:['المحاضرين','Teachers'], packages:['الباقات','Packages'],
    continue:['كمّل من حيث وقفت','Continue watching'], resume:['أكمل الدرس','Resume'],
    statsHours:['ساعة مشاهدة','hours watched'], statsSteps:['خطوة','steps'], statsCourses:['كورسات','courses'],
    suggested:['كورسات مقترحة','Suggested courses'], seeAll:['الكل','See all'],
    pkgTitle:['الباقات والعروض','Packages & offers'], teachersTitle:['محاضرين','Teachers'],
    storeTitle:['المتجر','Store'], academyFoot:['منصة تعليمية معتمدة','Accredited learning platform'],
    search:['ابحث عن كورس أو محاضر','Search courses or teachers'], all:['الكل','All'], sort:['ترتيب','Sort'],
    sortNew:['الأحدث','Newest'], sortTop:['الأعلى تقييمًا','Top rated'], sortLow:['الأقل سعرًا','Lowest price'],
    results:['نتيجة','results'], subscribe:['اشترك في الكورس','Subscribe'], subscribed:['أنت مشترك','Subscribed'],
    free:['ابدأ مجانًا','Start free'], locked:['مقفول','Locked'], chapters:['محتوى الكورس','Course content'],
    lessons:['درس','lessons'], students:['طالب','students'], rating:['تقييم','rating'],
    nextLesson:['الدرس التالي','Next lesson'], attachments:['مرفقات','Attachments'], quiz:['كويز','Quiz'],
    notes:['ملاحظات','Notes'], rate:['تقييم','Rate'], support:['دعم','Support'],
    startQuiz:['ابدأ الكويز','Start quiz'], question:['سؤال','Question'], of:['من','of'],
    next:['التالي','Next'], prev:['السابق','Back'], finish:['إظهار النتيجة','Show result'],
    correct:['إجابة صحيحة','Correct'], wrong:['إجابة غلط','Wrong'], review:['مراجعة الإجابات','Review answers'],
    retry:['أعد المحاولة','Try again'], score:['النتيجة','Score'],
    grid:['شبكة','Grid'], list:['قائمة','List'], perMonth:['لمدة ١٢ شهر','12 months'],
    buyPkg:['اشترك في الباقة','Subscribe'], details:['تفاصيل','Details'], addCart:['أضف للسلة','Add to cart'],
    cart:['السلة','Cart'], checkout:['إتمام الشراء','Checkout'], total:['الإجمالي','Total'],
    myCourses:['كورساتي','My courses'], saved:['المحفوظات','Saved'], notifs:['الإشعارات','Notifications'],
    wallet:['المحفظة','Wallet'], settings:['الإعدادات','Settings'], logout:['تسجيل الخروج','Sign out'],
    appearance:['المظهر','Appearance'], dark:['الوضع الليلي','Dark mode'], accent:['لون الأكسنت','Accent colour'],
    language:['اللغة','Language'], notifications:['الإشعارات','Notifications'], wifiOnly:['التحميل على الواي فاي فقط','Download on Wi-Fi only'],
    admin:['لوحة الأدمن','Admin dashboard'], revenue:['الإيرادات','Revenue'], activeStudents:['طلاب نشطين','Active students'],
    subs:['اشتراكات','Subscriptions'], completion:['متوسط الإتمام','Avg. completion'],
    latestStudents:['أحدث الطلاب','Latest students'], topCourses:['أعلى الكورسات','Top courses'],
    supportTitle:['الدعم الفني','Support'], soon:['قريبًا','Coming soon'],
    balance:['رصيد المحفظة','Wallet balance'], topUp:['شحن الرصيد','Top up'], history:['آخر العمليات','Recent activity'],
    name:['الاسم','Name'], phone:['رقم الموبايل','Mobile number'], password:['كلمة السر','Password'],
    login:['دخول','Sign in'], signup:['إنشاء حساب','Create account'], role:['اختار نوع الحساب','Choose account type'],
    student:['طالب','Student'], parent:['ولي أمر','Parent'], lecturer:['محاضر','Lecturer'],
    forgot:['نسيت كلمة السر؟','Forgot password?'], noAccount:['معندكش حساب؟','No account yet?'], haveAccount:['عندك حساب؟','Already have an account?'],
    terms:['بالدخول أنت موافق على الشروط وسياسة الخصوصية','By continuing you agree to the terms and privacy policy']
  }
};
