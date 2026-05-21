    // ══════════════════════════════════════════
    // LOGIN SCREEN
    // ══════════════════════════════════════════

    // ══════════════════════════════════════════
    // ROLE-BASED ACCESS SYSTEM
    // ══════════════════════════════════════════
    // Siz ID va parollarni shu yerda o'zgartirasiz!
    const USERS = [
      // role: admin, vojaty, chef, administrator, security, cleaner, parent
      { id: 'admin',         pass: '1234',     role: 'admin'         }, // hamma narsa ko'rinadi
      { id: 'vojaty01',      pass: 'voj123',   role: 'vojaty'        }, // faqat Дашборд
      { id: 'chef01',        pass: 'chef123',  role: 'chef'          }, // faqat Кухня
      { id: 'admin01',       pass: 'adm123',   role: 'administrator' }, // Дашборд + Регистрация + Сотрудники
      { id: 'security01',    pass: 'sec123',   role: 'security'      }, // faqat Охрана sahifasi
      { id: 'cleaner01',     pass: 'cln123',   role: 'cleaner'       }, // faqat Уборщица sahifasi
      // Ota-ona — Регистрация ro'yxati (o'qish), NOT Кухня, NOT Сотрудники
    ];

    // Qaysi rol qaysi sahifalarni ko'radi
    const ROLE_ACCESS = {
      admin:         ['dashboard','registration','staff','kitchen'],
      vojaty:        ['dashboard'],
      chef:          ['kitchen'],
      administrator: ['dashboard','registration','staff'],
      security:      ['staff'],   // Сотрудники ichida Охрана
      cleaner:       ['staff'],   // Сотрудники ichida Уборщица
      parent:        ['dashboard','registration'],
    };

    // Rol uchun birinchi default sahifa
    const ROLE_DEFAULT_PAGE = {
      admin:         'dashboard',
      vojaty:        'dashboard',
      chef:          'kitchen',
      administrator: 'dashboard',
      security:      'staff',
      cleaner:       'staff',
      parent:        'dashboard',
    };

    // Rol uchun staff sidebar default
    const ROLE_STAFF_DEFAULT = {
      security: 'security',
      cleaner:  'cleaner',
    };

    // Rol uchun kitchen sidebar default
    const ROLE_KITCHEN_DEFAULT = {
      chef: 'menu',
    };

    let currentUserRole = 'admin';

    function getAccess() { return ROLE_ACCESS[currentUserRole] || []; }
    function canSee(page) { return getAccess().includes(page); }

    const LANGS = {
      ru: {
        welcome:       'Добро пожаловать!',
        tabFilial:     'Из Филиала',
        tabParent:     'Регистрация',
        idLabel:       'ID',
        passLabel:     'Пароль',
        btnLogin:      'Войти',
        errEmpty:      'Введите ID и пароль',
        errWrong:      'Неверный ID или пароль',
        regWelcome:    'Регистрация родителя',
        regName:       'Ваше имя (ФИО)',
        regPhone:      'Номер телефона',
        regChild:      'Имя ребёнка',
        regPass:       'Придумайте пароль',
        regPass2:      'Повторите пароль',
        regErrFill:    'Заполните все поля',
        regErrPass:    'Пароли не совпадают',
        regOk:         'Заявка отправлена! Ожидайте подтверждения.',
        btnReg:        'Отправить заявку',
        footer:        '© 2025 Happy Summer · Детский лагерь',
      },
      uz: {
        welcome:       'Xush kelibsiz!',
        tabFilial:     'Filialdan',
        tabParent:     'Ro\'yxatdan o\'tish',
        idLabel:       'ID',
        passLabel:     'Parol',
        btnLogin:      'Kirish',
        errEmpty:      'ID va parolni kiriting',
        errWrong:      'Noto\'g\'ri ID yoki parol',
        regWelcome:    'Ota-ona ro\'yxatdan o\'tishi',
        regName:       'Ismingiz (F.I.Sh.)',
        regPhone:      'Telefon raqam',
        regChild:      'Farzand ismi',
        regPass:       'Parol o\'ylab toping',
        regPass2:      'Parolni takrorlang',
        regErrFill:    'Barcha maydonlarni to\'ldiring',
        regErrPass:    'Parollar mos kelmadi',
        regOk:         'Ariza yuborildi! Tasdiqlashni kuting.',
        btnReg:        'Arizani yuborish',
        footer:        '© 2025 Happy Summer · Bolalar lageri',
      },
      en: {
        welcome:       'Welcome!',
        tabFilial:     'Branch',
        tabParent:     'Register',
        idLabel:       'ID',
        passLabel:     'Password',
        btnLogin:      'Sign In',
        errEmpty:      'Please enter ID and password',
        errWrong:      'Incorrect ID or password',
        regWelcome:    'Parent Registration',
        regName:       'Your full name',
        regPhone:      'Phone number',
        regChild:      'Child\'s name',
        regPass:       'Create a password',
        regPass2:      'Confirm password',
        regErrFill:    'Please fill all fields',
        regErrPass:    'Passwords do not match',
        regOk:         'Application sent! Awaiting confirmation.',
        btnReg:        'Submit Application',
        footer:        '© 2025 Happy Summer · Children\'s Camp',
      },
    };

    let currentLang = 'ru';
    let loginRole   = 'filial';
    let parentApplicants = [];
    try { const s=localStorage.getItem('hs_applicants'); if(s) parentApplicants=JSON.parse(s); } catch(e){}

    function applyLang(lang) {
      currentLang = lang;
      document.documentElement.lang = lang;
      document.getElementById('tab-filial-label').textContent = LANGS[lang].tabFilial;
      document.getElementById('tab-parent-label').textContent = LANGS[lang].tabParent;
      document.getElementById('login-footer').textContent     = LANGS[lang].footer;
      renderLoginForm();
    }

    function renderLoginForm() {
      const t    = LANGS[currentLang];
      const body = document.getElementById('login-form-body');

      if(loginRole === 'filial') {
        document.getElementById('login-welcome').textContent = t.welcome;
        body.innerHTML = `
          <div class="login-fields">
            <div class="login-field-wrap">
              <input class="login-input" type="text" id="login-id" placeholder=" " autocomplete="off">
              <label class="login-label">${t.idLabel}</label>
            </div>
            <div class="login-field-wrap">
              <input class="login-input" type="password" id="login-pass" placeholder=" " autocomplete="off">
              <label class="login-label">${t.passLabel}</label>
              <button class="login-eye" id="login-eye-btn" type="button">👁</button>
            </div>
          </div>
          <div class="login-error" id="login-error"></div>
          <button class="login-submit" id="login-submit">${t.btnLogin}</button>`;

        document.getElementById('login-eye-btn').addEventListener('click', () => {
          const inp = document.getElementById('login-pass');
          inp.type = inp.type==='password' ? 'text' : 'password';
        });
        document.getElementById('login-submit').addEventListener('click', doLogin);
        document.getElementById('login-pass').addEventListener('keydown', e=>{ if(e.key==='Enter') doLogin(); });
        document.getElementById('login-id').addEventListener('keydown',   e=>{ if(e.key==='Enter') document.getElementById('login-pass').focus(); });

      } else {
        // REGISTRATION
        document.getElementById('login-welcome').textContent = t.regWelcome;
        body.innerHTML = `
          <div class="login-fields">
            <div class="login-field-wrap">
              <input class="login-input" type="text"     id="reg-name"  placeholder=" ">
              <label class="login-label">${t.regName}</label>
            </div>
            <div class="login-field-wrap">
              <input class="login-input" type="tel"      id="reg-phone" placeholder=" ">
              <label class="login-label">${t.regPhone}</label>
            </div>
            <div class="login-field-wrap">
              <input class="login-input" type="text"     id="reg-child" placeholder=" ">
              <label class="login-label">${t.regChild}</label>
            </div>
            <div class="login-field-wrap">
              <input class="login-input" type="password" id="reg-pass"  placeholder=" ">
              <label class="login-label">${t.regPass}</label>
            </div>
            <div class="login-field-wrap">
              <input class="login-input" type="password" id="reg-pass2" placeholder=" ">
              <label class="login-label">${t.regPass2}</label>
            </div>
          </div>
          <div class="login-error" id="login-error"></div>
          <button class="login-submit reg-submit" id="login-submit">${t.btnReg}</button>`;

        document.getElementById('login-submit').addEventListener('click', doRegister);
        document.getElementById('reg-pass2').addEventListener('keydown', e=>{ if(e.key==='Enter') doRegister(); });
      }
    }

    // App header lang switcher (in main app)
    document.getElementById('header-lang-switcher')?.addEventListener('click', e => {
      const btn = e.target.closest('.header-lang-btn'); if(!btn) return;
      document.querySelectorAll('.header-lang-btn').forEach(b => b.classList.toggle('active', b===btn));
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang===btn.dataset.lang));
      applyLang(btn.dataset.lang);
    });

    // Lang switcher (login page)
    document.getElementById('lang-switcher').addEventListener('click', e => {
      const btn = e.target.closest('.lang-btn'); if(!btn) return;
      document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active', b===btn));
      document.querySelectorAll('.header-lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang===btn.dataset.lang));
      applyLang(btn.dataset.lang);
    });

    // Role tabs
    document.querySelectorAll('.login-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.login-tab').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        loginRole = btn.dataset.role;
        renderLoginForm();
      });
    });

    function doLogin() {
      const id   = document.getElementById('login-id')?.value.trim();
      const pass = document.getElementById('login-pass')?.value.trim();
      const t    = LANGS[currentLang];
      const err  = document.getElementById('login-error');
      if(!id||!pass) { err.textContent=t.errEmpty; shake(); return; }
      // Check staff users
      const user = USERS.find(u => u.id===id && u.pass===pass);
      if(user) { currentUserRole = user.role; enterApp(); return; }
      // Check registered parents (phone = id, password they set)
      const parent = parentApplicants.find(p => p.phone===id && p.pass===pass && p.approved);
      if(parent) { currentUserRole = 'parent'; enterApp(); return; }
      err.textContent = t.errWrong; shake();
    }

    function doRegister() {
      const name  = document.getElementById('reg-name')?.value.trim();
      const phone = document.getElementById('reg-phone')?.value.trim();
      const child = document.getElementById('reg-child')?.value.trim();
      const pass  = document.getElementById('reg-pass')?.value.trim();
      const pass2 = document.getElementById('reg-pass2')?.value.trim();
      const t     = LANGS[currentLang];
      const err   = document.getElementById('login-error');
      if(!name||!phone||!child||!pass||!pass2) { err.textContent=t.regErrFill; shake(); return; }
      if(pass!==pass2) { err.textContent=t.regErrPass; shake(); return; }
      parentApplicants.push({ id: Date.now().toString(36), name, phone, child, pass, date: new Date().toLocaleDateString('ru'), approved: true });
      try { localStorage.setItem('hs_applicants', JSON.stringify(parentApplicants)); } catch(e){}
      err.style.color='#16a34a';
      err.textContent = t.regOk;
      const btn = document.getElementById('login-submit');
      btn.disabled=true; btn.style.opacity='.5';
      // Auto clear after 3s
      setTimeout(()=>{ err.textContent=''; err.style.color=''; btn.disabled=false; btn.style.opacity=''; renderLoginForm(); }, 3500);
    }

    function enterApp() {
      const s = document.getElementById('login-screen');
      s.style.transition='opacity .35s ease, transform .35s ease';
      s.style.opacity='0'; s.style.transform='scale(1.04)';
      setTimeout(()=>{
        s.style.display='none';
        document.getElementById('main-app').style.display='';
        setTimeout(()=>{
          applyRoleAccess();
          applyAppLang(currentLang || 'ru');
        }, 0);
      }, 350);
    }

    function shake() {
      const card = document.querySelector('.login-card');
      card.style.animation='none';
      requestAnimationFrame(()=>{ card.style.animation='loginShake .4s ease'; });
    }

    // Init
    renderLoginForm();
    applyLang('ru');


    // ── SQUADS ────────────────────────────────
    const SQUADS = [
      {name:'RED',    age:'6-7 лет',   max:30, color:'#ef4444'},
      {name:'YELLOW', age:'7-8 лет',   max:30, color:'#eab308'},
      {name:'ORANGE', age:'8-9 лет',   max:30, color:'#f97316'},
      {name:'GREEN',  age:'6-9 лет',   max:30, color:'#22c55e'},
      {name:'BRONZE', age:'10-11 лет', max:30, color:'#b45309'},
      {name:'BROWN',  age:'14-15 лет', max:30, color:'#92400e'},
      {name:'PURPLE', age:'6-9 лет',   max:30, color:'#a855f7'},
      {name:'GOLD',   age:'12-13 лет', max:30, color:'#ca8a04'},
      {name:'CYAN',   age:'14-15 лет', max:30, color:'#0891b2'},
      {name:'KHAKI',  age:'6-9 лет',   max:30, color:'#65a30d'},
      {name:'WHITE',  age:'14-16 лет', max:30, color:'#94a3b8'},
      {name:'BLACK',  age:'14-16 лет', max:30, color:'#475569'},
      {name:'VIOLET', age:'13-14 лет', max:30, color:'#7c3aed'},
      {name:'GRAY',   age:'14-16 лет', max:30, color:'#6b7280'},
      {name:'LIME',   age:'15-16 лет', max:30, color:'#84cc16'},
      {name:'SILVER', age:'11-12 лет', max:30, color:'#64748b'},
    ];

    // ── SHIFTS ────────────────────────────────
    const SHIFTS = {
      '1':{name:'Terra',      desc:'Режим выживания on. Джунгли, карты сокровищ и вайб Jumanji с драйвом Uncharted. Ищем артефакты и проходим квесты!'},
      '2':{name:'Arcana',     desc:'Дуэли на палочках, турнир факультетов и квиддич. Фанатам Harry Potter, The Chronicles of Narnia и The Lord of the Rings рекомендовано!'},
      '3':{name:'Aiko',       desc:'Рай для фанатов аниме. Прокачка скиллов, кланы и битвы в стиле Attack on Titan, Jujutsu Kaisen, Solo Leveling и эстетика миров Hayao Miyazaki.'},
      '4':{name:'Lumina',     desc:'Камера, мотор! Снимаем свои блокбастеры и шагаем по красной дорожке за личным лагерным «Оскаром».'},
      '5':{name:'Nova',       desc:'Marvel или DC? Решим в честном баттле. Собираем команду супергероев и спасаем мультивселенную в эпичной битве.'},
      '6':{name:'Mindora',    desc:'Тем, кто любит загадки. Расследования в духе Stranger Things, секретные лаборатории и баттлы умов против ChatGPT.'},
      '7':{name:'Infinity',   desc:'Герои Terra, маги Arcana, воины Aiko, звёзды Lumina, суперкоманды Nova и стратеги Mindora – всё в одной смене.'},
      '8':{name:'Homecoming', desc:'Возвращение на Землю. Собираем лучшие моменты, устраиваем грандиозный бал и красиво закрываем сезон.'},
    };

    // ── RANDOM HELPERS ─────────────────────────
    const MN = ['Алексей','Дмитрий','Иван','Сергей','Артём','Никита','Андрей','Егор','Владимир','Максим'];
    const FN = ['Мария','Анна','Екатерина','Ольга','Юлия','Наталья','Алина','Дарья','Елена','Татьяна'];
    const ML = ['Иванов','Петров','Сидоров','Козлов','Смирнов','Попов','Лебедев','Новиков','Волков','Морозов'];
    const FL = ['Иванова','Петрова','Сидорова','Козлова','Смирнова','Попова','Лебедева','Новикова','Волкова','Морозова'];
    const rnd = a => a[Math.floor(Math.random()*a.length)];
    const rndPhone = () => {
      const ops=['90','91','93','94','95','97','98','99','33','71'];
      return `+998 ${rnd(ops)} ${~~(Math.random()*900+100)}-${~~(Math.random()*90+10)}-${~~(Math.random()*90+10)}`;
    };

    // ── COUNSELORS: generated once, editable ──
    // Structure: COUNSELORS[squadName][shift] = [{name,phone,gender}, {name,phone,gender}]
    let COUNSELORS = {};
    function initCounselors() {
      SQUADS.forEach(sq => {
        COUNSELORS[sq.name] = {};
        for(let s=1;s<=8;s++) {
          COUNSELORS[sq.name][s] = [
            {name:`${rnd(ML)} ${rnd(MN)}`, phone:rndPhone(), gender:'М'},
            {name:`${rnd(FL)} ${rnd(FN)}`, phone:rndPhone(), gender:'Ж'},
          ];
        }
      });
    }

    // ── STATE ──────────────────────────────────
    let children = [];
    let activePage = 'dashboard';
    let dbShift = '1';    // dashboard active shift
    let regShift = '1';   // registration active shift
    let editingId = null;
    let qrChild = null;
    let renamingKey = null; // {squad, shift, idx}
    let currentPage = 1;
    const PAGE_SIZE = 25;



    // ══════════════════════════════════════════
    // APP-WIDE i18n (sidebar, header, buttons)
    // ══════════════════════════════════════════
    const APP_T = {
      ru: {
        // Header
        scanQr:       'Сканировать QR',
        downloadExcel:'Скачать в Excel',
        // Sidebar nav
        dashboard:    'Дашборд',
        registration: 'Регистрация',
        // Sidebar sections
        navLabel:     'Навигация',
        shiftsLabel:  'Смены',
        squadsLabel:  'Отряды',
        staffLabel:   'Сотрудники',
        kitchenLabel: 'Кухня',
        deliveryLabel:'Доставка',
        // Staff roles
        vojaty:       'Вожатый',
        chef:         'Повар',
        administrator:'Администратор',
        security:     'Охрана',
        cleaner:      'Уборщица',
        // Kitchen
        menuTab:      'Меню',
        productsTab:  'Продукты',
        incomeTab:    'Приход',
        remainsTab:   'Остаток',
        spoilageTab:  'Порча',
        deliveryTab:  'Карта филиалов',
        // Dashboard
        children:     'Всего детей',
        squads:       'Отрядов',
        counselors:   'Вожатых',
        sent:         'Отправлено',
        boys:         'мальч.',
        girls:        'дев.',
        // Registration table
        tableAll:     'Все отряды',
        allStatuses:  'Все статусы',
        statusSent:   'Отправлен',
        statusUnsent: 'Не отправлен',
        search:       'Поиск...',
        addChild:     'Добавить ребёнка',
        // Shifts
        shift:        'Смена',
        // Meal times
        breakfast:    'Завтрак',
        lunch:        'Обед',
        snack:        'Полдник',
        dinner:       'Ужин',
      },
      uz: {
        scanQr:       'QR Skanerlash',
        downloadExcel:'Excelga yuklash',
        dashboard:    'Boshqaruv',
        registration: "Ro'yxat",
        navLabel:     'Navigatsiya',
        shiftsLabel:  'Smenalar',
        squadsLabel:  'Otryadlar',
        staffLabel:   'Xodimlar',
        kitchenLabel: 'Oshxona',
        deliveryLabel:'Yetkazib berish',
        vojaty:       'Vojatiy',
        chef:         'Oshpaz',
        administrator:'Administrator',
        security:     "Qo'riqchi",
        cleaner:      'Farrosh',
        menuTab:      'Menyu',
        productsTab:  'Mahsulotlar',
        incomeTab:    'Kirim',
        remainsTab:   'Qoldiq',
        spoilageTab:  'Chiqindi',
        deliveryTab:  'Filiallar xaritasi',
        children:     'Jami bolalar',
        squads:       'Otryadlar',
        counselors:   'Vojatiylar',
        sent:         'Yuborildi',
        boys:         "o'g'il",
        girls:        "qiz",
        tableAll:     "Barcha otryadlar",
        allStatuses:  'Barcha holatlar',
        statusSent:   'Yuborildi',
        statusUnsent: "Yuborilmadi",
        search:       "Qidirish...",
        addChild:     "Bola qo'shish",
        shift:        'Smena',
        breakfast:    'Nonushta',
        lunch:        'Tushlik',
        snack:        'Choy vaqti',
        dinner:       'Kechki ovqat',
      },
      en: {
        scanQr:       'Scan QR',
        downloadExcel:'Download Excel',
        dashboard:    'Dashboard',
        registration: 'Registration',
        navLabel:     'Navigation',
        shiftsLabel:  'Sessions',
        squadsLabel:  'Squads',
        staffLabel:   'Staff',
        kitchenLabel: 'Kitchen',
        deliveryLabel:'Delivery',
        vojaty:       'Counselor',
        chef:         'Chef',
        administrator:'Administrator',
        security:     'Security',
        cleaner:      'Cleaner',
        menuTab:      'Menu',
        productsTab:  'Products',
        incomeTab:    'Incoming',
        remainsTab:   'Remaining',
        spoilageTab:  'Spoilage',
        deliveryTab:  'Branch Map',
        children:     'Total Children',
        squads:       'Squads',
        counselors:   'Counselors',
        sent:         'Sent',
        boys:         'boys',
        girls:        'girls',
        tableAll:     'All squads',
        allStatuses:  'All statuses',
        statusSent:   'Sent',
        statusUnsent: 'Not sent',
        search:       'Search...',
        addChild:     'Add child',
        shift:        'Session',
        breakfast:    'Breakfast',
        lunch:        'Lunch',
        snack:        'Snack',
        dinner:       'Dinner',
      },
    };

    function applyAppLang(lang) {
      // Sync both login and app lang switchers
      document.querySelectorAll('.main-lang-btn').forEach(b =>
        b.classList.toggle('active', b.dataset.lang === lang));
      document.querySelectorAll('.lang-btn').forEach(b =>
        b.classList.toggle('active', b.dataset.lang === lang));

      const t = APP_T[lang] || APP_T.ru;

      // Header buttons
      const scanBtn = document.getElementById('btn-scan-qr');
      if(scanBtn) scanBtn.childNodes[scanBtn.childNodes.length-1].textContent = ' ' + t.scanQr;
      const xlsBtn = document.getElementById('btn-export-excel');
      if(xlsBtn) xlsBtn.childNodes[xlsBtn.childNodes.length-1].textContent = ' ' + t.downloadExcel;

      // Sidebar nav
      const navBtns = document.querySelectorAll('.sidebar-btn:not(.staff-btn):not(.kitchen-btn):not(.delivery-btn)');
      navBtns.forEach(btn => {
        const page = btn.dataset.page;
        if(page === 'dashboard')    btn.querySelector('svg').nextSibling.textContent = ' ' + t.dashboard;
        if(page === 'registration') btn.querySelector('svg').nextSibling.textContent = ' ' + t.registration;
      });

      // Sidebar section labels
      document.querySelectorAll('.sidebar-section-label').forEach(el => {
        const txt = el.textContent.trim();
        if(txt === 'Навигация' || txt === 'Navigatsiya' || txt === 'Navigation') el.textContent = t.navLabel;
      });
      document.querySelectorAll('.acc-title').forEach(el => {
        const txt = el.textContent.trim();
        if(/Смены|Smenalar|Sessions/.test(txt))        el.lastChild.textContent = ' ' + t.shiftsLabel;
        if(/Отряды|Otryadlar|Squads/.test(txt))         el.lastChild.textContent = ' ' + t.squadsLabel;
        if(/Сотрудники|Xodimlar|Staff/.test(txt))       el.lastChild.textContent = ' ' + t.staffLabel;
        if(/Кухня|Oshxona|Kitchen/.test(txt))           el.lastChild.textContent = ' ' + t.kitchenLabel;
        if(/Доставка|Yetkazib|Delivery/.test(txt))      el.lastChild.textContent = ' ' + t.deliveryLabel;
      });

      // Staff buttons
      document.querySelectorAll('.staff-btn').forEach(btn => {
        const role = btn.dataset.role;
        const map = {vojaty:t.vojaty, chef:t.chef, administrator:t.administrator, security:t.security, cleaner:t.cleaner};
        if(map[role]) btn.lastChild.textContent = ' ' + map[role];
      });

      // Kitchen tabs — preserve emoji prefix
      document.querySelectorAll('.kitchen-tab').forEach(btn => {
        const ktab = btn.dataset.ktab;
        const emojiMap = {menu:'📋',products:'📦',income:'📥',remains:'🗂️',spoilage:'⚠️'};
        const map = {menu:t.menuTab, products:t.productsTab, income:t.incomeTab, remains:t.remainsTab, spoilage:t.spoilageTab};
        if(map[ktab]) btn.textContent = (emojiMap[ktab]||'') + ' ' + map[ktab];
      });

      // Mobile drawer labels
      const mLbls = {
        'mob-lbl-dashboard':   t.dashboard,
        'mob-lbl-registration':t.registration,
        'mob-lbl-shifts':      t.shiftsLabel,
        'mob-lbl-staff':       t.staffLabel,
        'mob-lbl-kitchen':     t.kitchenLabel,
        'mob-section-label':   t.navLabel,
        'mob-nav-label':       t.navLabel,
      };
      Object.entries(mLbls).forEach(([id,val])=>{ const el=document.getElementById(id); if(el) el.textContent=val; });

      // Drawer staff buttons
      document.querySelectorAll('.mob-staff-btn').forEach(btn => {
        const role = btn.dataset.role;
        const map = {vojaty:t.vojaty,chef:t.chef,administrator:t.administrator,security:t.security,cleaner:t.cleaner};
        if(map[role]) btn.childNodes[btn.childNodes.length-1].textContent = ' ' + map[role];
      });

      // Drawer kitchen buttons
      document.querySelectorAll('.mob-kitchen-btn').forEach(btn => {
        const k = btn.dataset.kitchen;
        const map = {menu:t.menuTab,products:t.productsTab,income:t.incomeTab,remains:t.remainsTab,spoilage:t.spoilageTab};
        if(map[k]) btn.childNodes[btn.childNodes.length-1].textContent = ' ' + map[k];
      });

      // Drawer shift buttons
      const shiftLabels = ['','Terra','Arcana','Aiko','Lumina','Nova','Mindora','Infinity','Homecoming'];
      const shiftEmojis = ['','🌿','🪄','🗾','🎬','🦸','🔎','🌌','🌍'];
      document.querySelectorAll('.mob-shift-btn').forEach(btn => {
        const sh = parseInt(btn.dataset.shift);
        if(sh>=1&&sh<=8) {
          const shiftWord = t.shift || 'Смена';
          btn.childNodes[btn.childNodes.length-1].textContent = ` ${shiftEmojis[sh]} ${shiftLabels[sh]} · ${shiftWord} ${sh}`;
        }
      });

      // Staff page add button
      document.getElementById('staff-hero-sub') && (document.getElementById('staff-hero-sub').textContent = 'Список сотрудников');

      // Search placeholder
      const searchInp = document.getElementById('search-input');
      if(searchInp) searchInp.placeholder = t.search;

      // Filter options
      const filterStatus = document.getElementById('filter-status-right');
      if(filterStatus) {
        filterStatus.options[0].text = t.allStatuses;
        if(filterStatus.options[1]) filterStatus.options[1].text = t.statusSent;
        if(filterStatus.options[2]) filterStatus.options[2].text = t.statusUnsent;
      }
      const filterSquad = document.getElementById('filter-squad-right');
      if(filterSquad && filterSquad.options[0]) filterSquad.options[0].text = t.tableAll;

      // Stat labels
      const labMap = [
        ['db-stat-label', 0, t.children],
        ['db-stat-label', 1, t.squads],
        ['db-stat-label', 2, t.counselors],
        ['db-stat-label', 3, t.sent],
      ];
      document.querySelectorAll('.db-stat-label').forEach((el, i) => {
        if(i===0) el.textContent = t.children;
        if(i===1) el.textContent = t.squads;
        if(i===2) el.textContent = t.counselors;
        if(i===3) el.textContent = t.sent;
      });

      // Add child button
      const addChildBtn = document.getElementById('btn-add-child');
      if(addChildBtn) addChildBtn.childNodes[addChildBtn.childNodes.length-1].textContent = ' ' + t.addChild;

      // Store for re-use
      window._appLang = lang;
    }

    // Main header lang switcher
    document.getElementById('main-lang-switcher')?.addEventListener('click', e => {
      const btn = e.target.closest('.main-lang-btn'); if(!btn) return;
      const lang = btn.dataset.lang;
      // Sync login switcher too
      currentLang = lang;
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang===lang));
      applyAppLang(lang);
    });

    // ══════════════════════════════════════════
    // ANIMATION HELPERS
    // ══════════════════════════════════════════

    // Count-up animation for stat numbers
    function animateCount(el, target, duration=600) {
      if(!el) return;
      const start = parseInt(el.textContent)||0;
      if(start===target) return;
      const startTime = performance.now();
      function update(now) {
        const p = Math.min((now-startTime)/duration, 1);
        const ease = 1 - Math.pow(1-p, 3); // easeOutCubic
        el.textContent = Math.round(start + (target-start)*ease);
        if(p<1) requestAnimationFrame(update);
        else el.textContent = target;
      }
      requestAnimationFrame(update);
    }

    // Animate stat cards when dashboard renders
    function animateDashboardStats(total, boys, girls, squads, counselors, sent) {
      setTimeout(()=>{
        animateCount(document.getElementById('db-total'), total);
        animateCount(document.getElementById('db-squads-cnt'), squads);
        animateCount(document.getElementById('db-counselors-cnt'), counselors);
        animateCount(document.getElementById('db-sent'), sent);
      }, 120);
    }

    // Stagger animation for list items
    function staggerItems(selector, parent, delay=30) {
      const items = (parent||document).querySelectorAll(selector);
      items.forEach((el, i) => {
        el.style.animationDelay = `${i * delay}ms`;
      });
    }

    // Page enter animation trigger
    function triggerPageAnim(pageId) {
      const page = document.getElementById(pageId);
      if(!page) return;
      page.style.animation = 'none';
      requestAnimationFrame(()=>{
        page.style.animation = '';
      });
    }

    // ── STORAGE ────────────────────────────────
    function save() {
      try {
        localStorage.setItem('hs_children', JSON.stringify(children));
        localStorage.setItem('hs_counselors', JSON.stringify(COUNSELORS));
      } catch(e){}
    }
    function load() {
      try {
        const c = localStorage.getItem('hs_children');
        if(c) children = JSON.parse(c);
        const v = localStorage.getItem('hs_counselors');
        if(v) COUNSELORS = JSON.parse(v);
        else initCounselors();
      } catch(e){ children=[]; initCounselors(); }
    }

    // ── UTILS ──────────────────────────────────
    function genId() { return Date.now().toString(36)+Math.random().toString(36).slice(2); }
    function calcAge(bd) {
      if(!bd) return null;
      const b=new Date(bd),t=new Date();
      let a=t.getFullYear()-b.getFullYear();
      if(t.getMonth()<b.getMonth()||(t.getMonth()===b.getMonth()&&t.getDate()<b.getDate())) a--;
      return a>=0?a:null;
    }
    function fmtDate(d) {
      if(!d) return '—';
      const p=d.split('-');
      return p.length===3?`${p[2]}.${p[1]}.${p[0]}`:d;
    }
    function squadColor(n) { return SQUADS.find(s=>s.name===n)?.color||'#94a3b8'; }

    let toastTmr;
    function toast(msg, type='info') {
      const el=document.getElementById('toast');
      el.textContent=msg; el.className=`toast ${type} show`;
      clearTimeout(toastTmr);
      toastTmr=setTimeout(()=>el.classList.remove('show'), 2800);
    }

    // ══════════════════════════════════════════
    // SIDEBAR NAVIGATION
    // ══════════════════════════════════════════

    // What each role can see
    const ROLE_PAGES = {
      admin:         ['dashboard','registration','staff','kitchen'],
      vojaty:        ['dashboard'],
      chef:          ['kitchen'],
      administrator: ['dashboard','registration','staff'],
      security:      ['staff'],
      cleaner:       ['staff'],
      parent:        ['dashboard','registration'],
    };

    function canSeePage(page) {
      return (ROLE_PAGES[currentUserRole]||['dashboard']).includes(page);
    }

    function applyRoleAccess() {
      const allowed = ROLE_PAGES[currentUserRole] || ['dashboard'];

      // Sidebar nav buttons
      document.querySelectorAll('.sidebar-btn:not(.staff-btn):not(.kitchen-btn):not(.delivery-btn)').forEach(btn => {
        btn.style.display = allowed.includes(btn.dataset.page) ? '' : 'none';
      });

      // Смены accordion
      const shiftsHdr = document.getElementById('acc-shifts-hdr');
      const shiftsBod = document.getElementById('acc-shifts-body');
      const show_shifts = allowed.includes('dashboard') || allowed.includes('registration');
      if(shiftsHdr) { shiftsHdr.style.display = show_shifts ? '' : 'none'; shiftsBod.style.display = show_shifts ? '' : 'none'; }

      // Отряды accordion
      const squadsHdr = document.getElementById('acc-squads-hdr');
      const squadsBod = document.getElementById('acc-squads-body');
      if(squadsHdr) { squadsHdr.style.display = show_shifts ? '' : 'none'; squadsBod.style.display = show_shifts ? '' : 'none'; }

      // Сотрудники accordion
      const staffHdr = document.getElementById('acc-staff-hdr');
      const staffBod = document.getElementById('acc-staff-body');
      const show_staff = allowed.includes('staff');
      if(staffHdr) { staffHdr.style.display = show_staff ? '' : 'none'; staffBod.style.display = show_staff ? '' : 'none'; }

      // Staff buttons inside accordion — per role
      document.querySelectorAll('.staff-btn').forEach(btn => {
        const r = btn.dataset.role;
        let visible = true;
        if (currentUserRole === 'security')      visible = r === 'security';
        else if (currentUserRole === 'cleaner')  visible = r === 'cleaner';
        else if (currentUserRole === 'chef')     visible = r === 'chef';
        else if (currentUserRole === 'vojaty')   visible = r === 'vojaty';
        else if (currentUserRole === 'parent')   visible = false;
        btn.style.display = visible ? '' : 'none';
      });

      // Кухня accordion
      const kitchHdr = document.getElementById('acc-kitchen-hdr');
      const kitchBod = document.getElementById('acc-kitchen-body');
      const show_kitchen = allowed.includes('kitchen');
      if(kitchHdr) { kitchHdr.style.display = show_kitchen ? '' : 'none'; kitchBod.style.display = show_kitchen ? '' : 'none'; }

      // Mobile: inject menu button + apply role to drawer
      if(window.innerWidth <= 600) {
        injectMobMenuBtn();
        applyRoleToDrawer(allowed);
      }

      // Navigate to first allowed page
      const defaultPage = allowed[0] || 'dashboard';
      if(currentUserRole === 'security') { switchPage('staff'); switchStaffRole('security'); }
      else if(currentUserRole === 'cleaner') { switchPage('staff'); switchStaffRole('cleaner'); }
      else if(currentUserRole === 'chef') { switchPage('kitchen'); }
      else { switchPage(defaultPage); }
    }

    function buildMobileBottomNav(allowed) {
      const nav = document.querySelector('.sidebar-nav');
      if(!nav) return;
      // Remove injected mobile btns from previous call
      nav.querySelectorAll('.mobile-injected').forEach(el=>el.remove());

      const extra = [];
      if(allowed.includes('staff')) extra.push({ page:'staff', icon:'👨‍💼', label:'Сотрудники' });
      if(allowed.includes('kitchen')) extra.push({ page:'kitchen', icon:'🍳', label:'Кухня' });

      extra.forEach(item => {
        const btn = document.createElement('button');
        btn.className = 'sidebar-btn mobile-injected';
        btn.dataset.page = item.page;
        btn.innerHTML = `<span style="font-size:22px;line-height:1">${item.icon}</span><span>${item.label}</span>`;
        btn.addEventListener('click', () => switchPage(item.page));
        nav.appendChild(btn);
      });
    }

    function switchPage(page) {
      activePage = page;
      document.querySelectorAll('.sidebar-btn:not(.staff-btn):not(.kitchen-btn):not(.delivery-btn)').forEach(b => {
        b.classList.toggle('active', b.dataset.page===page);
      });
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.getElementById(`page-${page}`)?.classList.add('active');
      if(page==='dashboard')    { syncDbShift(dbShift); renderDashboard(); }
      if(page==='registration') renderRegistration();
      if(page==='staff')        renderStaff();
      if(page==='kitchen')      renderKitchen();
    }

    document.querySelectorAll('.sidebar-btn:not(.staff-btn):not(.kitchen-btn):not(.delivery-btn)').forEach(btn => {
      btn.addEventListener('click', () => switchPage(btn.dataset.page));
    });

    // Mobile smena tabs (horizontal scroll on phone)
    document.getElementById('mobile-smena-bar')?.addEventListener('click', e => {
      const btn = e.target.closest('.mobile-smena-tab');
      if(!btn) return;
      dbShift = btn.dataset.shift;
      // Sync mobile tabs
      document.querySelectorAll('.mobile-smena-tab').forEach(b =>
        b.classList.toggle('active', b.dataset.shift===dbShift)
      );
      // Sync sidebar
      syncDbShift(dbShift);
      renderDashboard();
    });

    // Sidebar shift clicks → go to dashboard + select shift
    document.getElementById('sidebar-shifts').addEventListener('click', e => {
      const btn = e.target.closest('.sidebar-shift');
      if(!btn) return;
      dbShift = btn.dataset.shift;
      // Also sync registration shift
      regShift = dbShift;
      syncDbShift(dbShift);
      switchPage('dashboard');
      renderDashboard();
      // Update registration shift selector too
      document.getElementById('f-shift').value = dbShift;
      syncRegTitle();
    });

    function syncDbShift(shift) {
      document.querySelectorAll('.sidebar-shift').forEach(b =>
        b.classList.toggle('active', b.dataset.shift===shift)
      );
    }

    // ── SIDEBAR SQUADS MINI ────────────────────
    function renderSidebarSquads() {
      const el = document.getElementById('sidebar-squads');
      el.innerHTML = SQUADS.map(sq => {
        const cnt = children.filter(c=>c.squad===sq.name).length;
        return `<div class="sq-mini-row">
          <div class="sq-mini-dot" style="background:${sq.color}"></div>
          <div class="sq-mini-name">${sq.name}</div>
          <div class="sq-mini-count">${cnt}</div>
        </div>`;
      }).join('');
    }

    // ── SIDEBAR SHIFT COUNTS ───────────────────
    function renderSidebarCounts() {
      for(let s=1;s<=8;s++) {
        const cnt = children.filter(c=>String(c.shift)===String(s)).length;
        const el = document.getElementById(`ss-count-${s}`);
        if(el) { el.textContent=cnt; el.className=`ss-count ${cnt===0?'zero':''}`; }
      }
    }

    // ══════════════════════════════════════════
    // DASHBOARD
    // ══════════════════════════════════════════
    function renderDashboard() {
      const sh = SHIFTS[dbShift];
      document.getElementById('hero-badge').textContent = `Смена ${dbShift}`;
      document.getElementById('hero-title').textContent = sh.name;
      document.getElementById('hero-desc').textContent = sh.desc;

      const sc = children.filter(c=>String(c.shift)===String(dbShift));
      const boys = sc.filter(c=>c.gender==='М').length;
      const girls = sc.filter(c=>c.gender==='Ж').length;
      const sent = sc.filter(c=>c.status==='Отправлен').length;
      const activeSquads = new Set(sc.map(c=>c.squad).filter(Boolean));

      animateCount(document.getElementById('db-total'),         sc.length);
      document.getElementById('db-gender').textContent = `${boys} мальч. · ${girls} дев.`;
      animateCount(document.getElementById('db-squads-cnt'),    activeSquads.size);
      animateCount(document.getElementById('db-counselors-cnt'),activeSquads.size*2);
      animateCount(document.getElementById('db-sent'),          sent);
      document.getElementById('db-sent-pct').textContent = sc.length?`${Math.round(sent/sc.length*100)}%`:'0%';

      renderDbSquads(sc, activeSquads);
      renderDbCounselors(activeSquads);
      renderDbChildren(sc);
    }

    function renderDbSquads(sc, activeSquads) {
      const el = document.getElementById('db-squad-rows');
      // Show ALL 16 squads always
      const show = SQUADS;
      el.innerHTML = show.map(sq=>{
        const cnt = sc.filter(c=>c.squad===sq.name).length;
        return `<div class="db-squad-row">
          <div class="db-sq-left">
            <div class="db-sq-dot" style="background:${sq.color}"></div>
            <div><div class="db-sq-name" style="color:${sq.color}">${sq.name}</div><div class="db-sq-age">${sq.age}</div></div>
          </div>
          <div class="db-sq-right">
            <div class="db-sq-count" style="color:${sq.color}">${cnt}</div>
            <div class="db-sq-max">из ${sq.max}</div>
          </div>
        </div>`;
      }).join('');
    }

    function renderDbCounselors(activeSquads) {
      const el = document.getElementById('db-counselor-rows');
      // Show ALL squads in counselors section
      const showSquads = SQUADS;
      if(!showSquads.length){ el.innerHTML='<div class="db-empty"><div class="ei">👨‍🏫</div><p>Нет вожатых</p></div>'; return; }

      el.innerHTML = showSquads.map(sq=>{
        const color = sq.color;
        const pair = COUNSELORS[sq.name]?.[dbShift]||[];
        const personHtml = (c,idx) => {
          if(!c) return '';
          const border = idx===0?color:'#94a3b8';
          return `<div class="db-voj-person" style="border-left-color:${border}">
            <button class="db-voj-edit" data-squad="${sq.name}" data-shift="${dbShift}" data-idx="${idx}" title="Изменить имя">✏️</button>
            <div class="db-voj-gender">${c.gender==='М'?'👨':'👩'}</div>
            <div class="db-voj-name" data-squad="${sq.name}" data-shift="${dbShift}" data-idx="${idx}">${c.name}</div>
            <div class="db-voj-phone">${c.phone}</div>
          </div>`;
        };
        return `<div class="db-voj-row">
          <div>
            <span class="db-voj-squad-label" style="background:${color}22;color:${color};border:1px solid ${color}44">${sq.name}</span>
          </div>
          <div class="db-voj-pair">
            ${personHtml(pair[0],0)}
            ${personHtml(pair[1],1)}
          </div>
        </div>`;
      }).join('');

      // Rename buttons
      el.querySelectorAll('.db-voj-edit').forEach(btn=>{
        btn.addEventListener('click', e=>{
          e.stopPropagation();
          openRenameModal(btn.dataset.squad, btn.dataset.shift, parseInt(btn.dataset.idx));
        });
      });
    }

    function renderDbChildren(sc) {
      const el = document.getElementById('db-child-rows');
      if(!sc.length){ el.innerHTML='<div class="db-empty"><div class="ei">👶</div><p>Нет детей</p></div>'; return; }
      el.innerHTML = sc.slice(0,25).map(child=>{
        const name = [child.lastName,child.firstName].filter(Boolean).join(' ')||'—';
        const color = squadColor(child.squad);
        const ava = child.gender==='Ж'?'Ж':'М';
        const age = calcAge(child.birthdate);
        const sc2 = child.status==='Отправлен'?'badge-sent':'badge-unsent';
        return `<div class="db-child-row">
          <div class="db-child-ava">${ava}</div>
          <div class="db-child-info">
            <div class="db-child-name">${name}</div>
            <div class="db-child-meta" style="color:${color}"><strong>${child.squad||'—'}</strong>${age!==null?' · '+age+' лет':''}</div>
          </div>
          <div class="db-child-right">
            <span class="badge ${sc2}">${child.status==='Отправлен'?'✓':'—'}</span>
            <button class="db-qr-btn" onclick="openQRModal('${child.id}')" title="QR">📱</button>
          </div>
        </div>`;
      }).join('');
      if(sc.length>25) el.innerHTML+=`<div style="padding:10px 16px;text-align:center;font-size:12px;color:var(--text-3)">+ ещё ${sc.length-25}</div>`;
    }

    // Hero reg button
    document.getElementById('hero-reg-btn').addEventListener('click', ()=>{
      regShift = dbShift;
      document.getElementById('f-shift').value = dbShift;
      syncRegTitle();
      switchPage('registration');
    });

    // ══════════════════════════════════════════
    // RENAME COUNSELOR
    // ══════════════════════════════════════════
    function openRenameModal(squad, shift, idx) {
      renamingKey = {squad, shift: parseInt(shift), idx};
      const c = COUNSELORS[squad]?.[shift]?.[idx];
      if(!c) return;
      document.getElementById('rename-input').value = c.name;
      document.getElementById('rename-phone').value = c.phone;
      document.getElementById('modal-rename').classList.add('open');
      document.getElementById('rename-input').focus();
    }
    document.getElementById('rename-close').addEventListener('click',()=>document.getElementById('modal-rename').classList.remove('open'));
    document.getElementById('rename-cancel').addEventListener('click',()=>document.getElementById('modal-rename').classList.remove('open'));
    document.getElementById('modal-rename').addEventListener('click',e=>{
      if(e.target===document.getElementById('modal-rename')) document.getElementById('modal-rename').classList.remove('open');
    });
    document.getElementById('rename-save').addEventListener('click',()=>{
      if(!renamingKey) return;
      const {squad,shift,idx} = renamingKey;
      const name = document.getElementById('rename-input').value.trim();
      const phone = document.getElementById('rename-phone').value.trim();
      if(!name){ toast('Введите имя','error'); return; }
      if(!COUNSELORS[squad]) COUNSELORS[squad]={};
      if(!COUNSELORS[squad][shift]) COUNSELORS[squad][shift]=[];
      if(!COUNSELORS[squad][shift][idx]) COUNSELORS[squad][shift][idx]={gender:idx===0?'М':'Ж'};
      COUNSELORS[squad][shift][idx].name = name;
      if(phone) COUNSELORS[squad][shift][idx].phone = phone;
      save();
      document.getElementById('modal-rename').classList.remove('open');
      toast('Имя обновлено ✓','success');
      renderDashboard();
    });

    // ══════════════════════════════════════════
    // REGISTRATION
    // ══════════════════════════════════════════
    function populateSquadSelects() {
      ['f-squad','ef-squad'].forEach(id=>{
        const el=document.getElementById(id); if(!el) return;
        el.innerHTML='';
        SQUADS.forEach(sq=>{ const o=document.createElement('option'); o.value=sq.name; o.textContent=sq.name; el.appendChild(o); });
      });
      const fsr=document.getElementById('filter-squad-right');
      if(fsr){ fsr.innerHTML='<option value="">Все отряды</option>'; SQUADS.forEach(sq=>{ const o=document.createElement('option'); o.value=sq.name; o.textContent=sq.name; fsr.appendChild(o); }); }
    }

    function syncRegTitle() {
      const sh = SHIFTS[regShift]||SHIFTS['1'];
      document.getElementById('table-title').textContent=`Смена ${regShift} · ${sh.name}`;
    }

    function getFiltered() {
      const search=document.getElementById('search-input').value.toLowerCase().trim();
      const squad=document.getElementById('filter-squad-right').value;
      const status=document.getElementById('filter-status-right').value;
      return children.filter(c=>{
        if(String(c.shift)!==String(regShift)) return false;
        if(search){ const n=`${c.lastName} ${c.firstName} ${c.middleName}`.toLowerCase(); if(!n.includes(search)&&!c.guardian?.toLowerCase().includes(search)) return false; }
        if(squad&&c.squad!==squad) return false;
        if(status&&c.status!==status) return false;
        return true;
      });
    }

    function renderTable() {
      const tbody=document.getElementById('children-tbody');
      const empty=document.getElementById('table-empty');
      const label=document.getElementById('table-count-label');
      const list=getFiltered();
      const total=list.length;
      const totalPages=Math.max(1,Math.ceil(total/PAGE_SIZE));
      if(currentPage>totalPages) currentPage=totalPages;
      const page=list.slice((currentPage-1)*PAGE_SIZE,currentPage*PAGE_SIZE);

      document.getElementById('btn-prev-page').disabled=currentPage<=1;
      document.getElementById('btn-next-page').disabled=currentPage>=totalPages;
      tbody.innerHTML='';

      if(!total){ empty.classList.add('show'); label.textContent='0 записей'; return; }
      empty.classList.remove('show');
      label.textContent=`${Math.min(PAGE_SIZE,page.length)} из ${total} записей`;

      page.forEach((child,i)=>{
        const idx=(currentPage-1)*PAGE_SIZE+i+1;
        const age=calcAge(child.birthdate);
        const color=squadColor(child.squad);
        const name=[child.lastName,child.firstName,child.middleName].filter(Boolean).join(' ')||'—';
        const sc=child.status==='Отправлен'?'badge-sent':'badge-unsent';
        const tr=document.createElement('tr');
        tr.innerHTML=`
          <td class="td-num">${idx}</td>
          <td><div class="squad-cell"><div class="squad-dot" style="background:${color}"></div>${child.squad||'—'}</div></td>
          <td class="child-name">${name}</td>
          <td style="text-align:center"><span class="gender-badge ${child.gender==='Ж'?'female':'male'}">${child.gender}</span></td>
          <td>${age!==null?age+' лет':'—'}</td>
          <td>${fmtDate(child.birthdate)}</td>
          <td>${child.contract||'—'}</td>
          <td><div class="contact-name">${child.guardian||'—'}</div><div class="contact-phone">${child.phone||''}</div></td>
          <td><span class="badge ${sc}">${child.status||'Не отправлен'}</span></td>
          <td><button class="qr-btn" data-qr="${child.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3M17 20h3M20 17v3"/></svg>
          </button></td>
          <td><div class="row-actions">
            <button class="act-btn act-edit" data-edit="${child.id}">✏️</button>
            <button class="act-btn act-del" data-del="${child.id}">🗑️</button>
          </div></td>`;
        tbody.appendChild(tr);
      });
    }

    function renderRegistration() { syncRegTitle(); renderTable(); }

    document.getElementById('children-tbody').addEventListener('click', e=>{
      const q=e.target.closest('[data-qr]');
      const ed=e.target.closest('[data-edit]');
      const dl=e.target.closest('[data-del]');
      if(q) openQRModal(q.dataset.qr);
      if(ed) openEditModal(ed.dataset.edit);
      if(dl){
        const c=children.find(x=>x.id===dl.dataset.del);
        if(c&&confirm(`Удалить ${[c.lastName,c.firstName].join(' ')}?`)){
          children=children.filter(x=>x.id!==dl.dataset.del);
          save(); renderAll(); toast('Удалено','error');
        }
      }
    });

    ['search-input','filter-squad-right','filter-status-right'].forEach(id=>{
      document.getElementById(id)?.addEventListener('input',()=>{currentPage=1;renderTable();});
      document.getElementById(id)?.addEventListener('change',()=>{currentPage=1;renderTable();});
    });
    document.getElementById('btn-prev-page').addEventListener('click',()=>{if(currentPage>1){currentPage--;renderTable();}});
    document.getElementById('btn-next-page').addEventListener('click',()=>{currentPage++;renderTable();});

    // Shift selector in form
    document.getElementById('f-shift').addEventListener('change',e=>{
      regShift=e.target.value; currentPage=1; syncRegTitle(); renderTable();
    });

    // ADD CHILD
    document.getElementById('btn-add-child').addEventListener('click',()=>{
      const last=document.getElementById('f-last').value.trim();
      const first=document.getElementById('f-first').value.trim();
      if(!first&&!last){ toast('Введите ФИО','error'); return; }
      const squad=document.getElementById('f-squad').value;
      if(!squad){ toast('Выберите отряд','error'); return; }
      const child={
        id:genId(), shift:document.getElementById('f-shift').value, squad,
        gender:document.getElementById('f-gender').value,
        lastName:last, firstName:first,
        middleName:document.getElementById('f-middle').value.trim(),
        birthdate:document.getElementById('f-birthdate').value,
        contract:document.getElementById('f-contract').value.trim(),
        clientType:document.getElementById('f-client-type').value,
        guardian:document.getElementById('f-guardian').value.trim(),
        phone:document.getElementById('f-phone').value.trim(),
        status:'Не отправлен',
      };
      children.push(child);
      save(); renderAll();
      toast(`${[last,first].filter(Boolean).join(' ')} добавлен ✓`,'success');
      ['f-last','f-first','f-middle','f-birthdate','f-contract','f-guardian','f-phone'].forEach(id=>document.getElementById(id).value='');
    });

    // ══════════════════════════════════════════
    // QR MODAL
    // ══════════════════════════════════════════
    function generateQR(text) {
      const img=document.createElement('img');
      img.crossOrigin='anonymous';
      img.src=`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(text)}&bgcolor=ffffff&color=111827&qzone=1`;
      img.width=200; img.height=200; img.style.borderRadius='8px'; img.alt='QR';
      img.onerror=()=>{
        const d=document.createElement('div');
        d.style.cssText='width:200px;height:200px;background:#f3f4f6;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;color:#6b7280;text-align:center;padding:20px';
        d.textContent='QR недоступен. Нужен интернет.';
        img.replaceWith(d);
      };
      return img;
    }

    function openQRModal(id) {
      qrChild=children.find(c=>c.id===id); if(!qrChild) return;
      const name=[qrChild.lastName,qrChild.firstName,qrChild.middleName].filter(Boolean).join(' ');
      document.getElementById('qr-name').textContent=name;
      const sh=SHIFTS[qrChild.shift]||{emoji:'',name:''};
      document.getElementById('qr-meta').textContent=`${qrChild.squad||'—'} · ${sh.emoji} ${sh.name} (Смена ${qrChild.shift||'—'})`;
      const disp=document.getElementById('qr-display');
      disp.innerHTML='';
      disp.appendChild(generateQR(`${name}|${qrChild.squad}|${qrChild.shift}|${qrChild.id}`));
      document.getElementById('modal-qr').classList.add('open');
    }
    window.openQRModal=openQRModal;

    document.getElementById('qr-close').addEventListener('click',()=>document.getElementById('modal-qr').classList.remove('open'));
    document.getElementById('modal-qr').addEventListener('click',e=>{if(e.target===document.getElementById('modal-qr'))document.getElementById('modal-qr').classList.remove('open');});

    document.getElementById('btn-dl-qr').addEventListener('click',()=>{
      // Mark as Отправлен immediately on click
      if(qrChild&&qrChild.status!=='Отправлен'){
        qrChild.status='Отправлен';
        save(); renderAll();
      }

      const img=document.getElementById('qr-display').querySelector('img');
      if(!img){ toast('Отправлен ✓','success'); return; }

      // Try canvas download (needs CORS)
      const canvas=document.createElement('canvas');
      canvas.width=200; canvas.height=200;
      try {
        canvas.getContext('2d').drawImage(img,0,0,200,200);
        const a=document.createElement('a');
        a.href=canvas.toDataURL('image/png');
        a.download=`QR_${[qrChild?.lastName,qrChild?.firstName].filter(Boolean).join('_')}.png`;
        a.click();
        toast('QR скачан · Статус: Отправлен ✓','success');
      } catch(e){
        // CORS blocked — open in new tab for manual save
        window.open(img.src,'_blank');
        toast('QR yangi tabda · Статус: Отправлен ✓','success');
      }
    });

    // ══════════════════════════════════════════
    // EDIT MODAL
    // ══════════════════════════════════════════
    function openEditModal(id) {
      const c=children.find(x=>x.id===id); if(!c) return;
      editingId=id;
      document.getElementById('ef-shift').value=c.shift||'1';
      document.getElementById('ef-squad').value=c.squad||'';
      document.getElementById('ef-last').value=c.lastName||'';
      document.getElementById('ef-first').value=c.firstName||'';
      document.getElementById('ef-middle').value=c.middleName||'';
      document.getElementById('ef-gender').value=c.gender||'М';
      document.getElementById('ef-birthdate').value=c.birthdate||'';
      document.getElementById('ef-contract').value=c.contract||'';
      document.getElementById('ef-type').value=c.clientType||'Физическое';
      document.getElementById('ef-status').value=c.status||'Не отправлен';
      document.getElementById('ef-guardian').value=c.guardian||'';
      document.getElementById('ef-phone').value=c.phone||'';
      document.getElementById('modal-edit').classList.add('open');
    }
    const closeEdit=()=>{document.getElementById('modal-edit').classList.remove('open');editingId=null;};
    document.getElementById('edit-close').addEventListener('click',closeEdit);
    document.getElementById('edit-cancel').addEventListener('click',closeEdit);
    document.getElementById('modal-edit').addEventListener('click',e=>{if(e.target===document.getElementById('modal-edit'))closeEdit();});
    document.getElementById('edit-save').addEventListener('click',()=>{
      const idx=children.findIndex(c=>c.id===editingId); if(idx===-1) return;
      Object.assign(children[idx],{
        shift:document.getElementById('ef-shift').value,
        squad:document.getElementById('ef-squad').value,
        lastName:document.getElementById('ef-last').value.trim(),
        firstName:document.getElementById('ef-first').value.trim(),
        middleName:document.getElementById('ef-middle').value.trim(),
        gender:document.getElementById('ef-gender').value,
        birthdate:document.getElementById('ef-birthdate').value,
        contract:document.getElementById('ef-contract').value.trim(),
        clientType:document.getElementById('ef-type').value,
        status:document.getElementById('ef-status').value,
        guardian:document.getElementById('ef-guardian').value.trim(),
        phone:document.getElementById('ef-phone').value.trim(),
      });
      save(); renderAll(); closeEdit(); toast('Сохранено ✓','success');
    });

    // EXPORT
    document.getElementById('btn-export-excel').addEventListener('click',()=>{
      const h=['Смена','Отряд','Фамилия','Имя','Отчество','Пол','Возраст','Дата рождения','Договор №','Тип','Контактное лицо','Телефон','Статус'];
      const rows=children.map(c=>[c.shift,c.squad,c.lastName,c.firstName,c.middleName,c.gender,calcAge(c.birthdate)??'',c.birthdate,c.contract,c.clientType,c.guardian,c.phone,c.status].map(v=>`"${(v||'').toString().replace(/"/g,'""')}"`));
      const csv=[h.join(','),...rows.map(r=>r.join(','))].join('\n');
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));
      a.download='HappySummer.csv'; a.click();
      toast('CSV скачан','success');
    });
    document.getElementById('btn-scan-qr').addEventListener('click',()=>toast('Используйте камеру для сканирования QR','info'));

    // ══════════════════════════════════════════
    // RENDER ALL
    // ══════════════════════════════════════════

    // ══════════════════════════════════════════
    // DELIVERY PAGE
    // ══════════════════════════════════════════

    // ══════════════════════════════════════════
    // MOBILE DRAWER
    // ══════════════════════════════════════════
    function openMobDrawer() {
      document.getElementById('mob-drawer')?.classList.add('open');
      document.getElementById('mob-overlay')?.classList.add('open');
      document.getElementById('mob-menu-btn')?.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeMobDrawer() {
      document.getElementById('mob-drawer')?.classList.remove('open');
      document.getElementById('mob-overlay')?.classList.remove('open');
      document.getElementById('mob-menu-btn')?.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.getElementById('mob-overlay')?.addEventListener('click', closeMobDrawer);
    document.getElementById('mob-drawer-close')?.addEventListener('click', closeMobDrawer);

    // Drawer nav buttons
    document.querySelectorAll('.mob-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        switchPage(btn.dataset.page);
        closeMobDrawer();
        syncMobDrawerActive();
      });
    });

    // Drawer shift buttons
    document.querySelectorAll('.mob-shift-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        dbShift = btn.dataset.shift;
        syncDbShift(dbShift);
        document.querySelectorAll('.mob-shift-btn').forEach(b => b.classList.toggle('active', b===btn));
        // Also navigate to dashboard
        switchPage('dashboard');
        closeMobDrawer();
      });
    });

    // Drawer staff buttons
    document.querySelectorAll('.mob-staff-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        switchPage('staff');
        switchStaffRole(btn.dataset.role);
        closeMobDrawer();
      });
    });

    // Drawer kitchen buttons
    document.querySelectorAll('.mob-kitchen-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        switchPage('kitchen');
        activeKTab = btn.dataset.kitchen;
        document.querySelectorAll('.kitchen-tab').forEach(b => b.classList.toggle('active', b.dataset.ktab===activeKTab));
        document.querySelectorAll('.kitchen-tab-content').forEach(el => el.classList.toggle('active', el.id===`ktab-${activeKTab}`));
        renderKitchen();
        closeMobDrawer();
      });
    });

    // Drawer accordion headers
    document.querySelectorAll('.mob-acc-header').forEach(hdr => {
      hdr.addEventListener('click', () => {
        hdr.classList.toggle('open');
        const bodyId = hdr.id.replace('mob-acc-', 'mob-') + '-body';
        document.getElementById(bodyId)?.classList.toggle('open');
      });
    });

    // Sync active state in drawer
    function syncMobDrawerActive() {
      document.querySelectorAll('.mob-nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.page === activePage);
      });
    }

    // Apply role to drawer — hide inaccessible items
    function applyRoleToDrawer(allowed) {
      // Nav links
      document.querySelectorAll('.mob-nav-btn').forEach(btn => {
        btn.style.display = allowed.includes(btn.dataset.page) ? '' : 'none';
      });
      // Staff section
      const staffSection = document.getElementById('mob-acc-staff');
      const staffBody    = document.getElementById('mob-staff-body');
      const showStaff    = allowed.includes('staff');
      if(staffSection) staffSection.style.display = showStaff ? '' : 'none';
      if(staffBody)    staffBody.style.display     = showStaff ? '' : 'none';
      // Staff role buttons
      document.querySelectorAll('.mob-staff-btn').forEach(btn => {
        const role = btn.dataset.role;
        let show = true;
        if(currentUserRole==='security')      show = role==='security';
        else if(currentUserRole==='cleaner')  show = role==='cleaner';
        else if(currentUserRole==='chef')     show = role==='chef';
        else if(currentUserRole==='vojaty')   show = role==='vojaty';
        else if(currentUserRole==='parent')   show = false;
        btn.style.display = show ? '' : 'none';
      });
      // Kitchen section
      const kitchSection = document.getElementById('mob-acc-kitchen');
      const kitchBody    = document.getElementById('mob-kitchen-body');
      const showKitchen  = allowed.includes('kitchen');
      if(kitchSection) kitchSection.style.display = showKitchen ? '' : 'none';
      if(kitchBody)    kitchBody.style.display     = showKitchen ? '' : 'none';
      // Shifts section — only if dashboard/reg allowed
      const shiftsSection = document.getElementById('mob-acc-shifts');
      const shiftsBody    = document.getElementById('mob-shifts-body');
      const showShifts    = allowed.includes('dashboard') || allowed.includes('registration');
      if(shiftsSection) shiftsSection.style.display = showShifts ? '' : 'none';
      if(shiftsBody)    shiftsBody.style.display     = showShifts ? '' : 'none';
      // Nav label
      const navSection = document.getElementById('mob-nav-links');
      const navDivider = navSection?.nextElementSibling;
      const hasNav = allowed.some(p=>['dashboard','registration'].includes(p));
      if(navSection) navSection.style.display = hasNav ? '' : 'none';
    }

    // Inject ☰ button into bottom nav
    function injectMobMenuBtn() {
      const nav = document.querySelector('.sidebar-nav');
      if(!nav || document.getElementById('mob-menu-btn')) return;
      const btn = document.createElement('button');
      btn.id = 'mob-menu-btn';
      btn.className = 'mob-menu-btn';
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="3" y1="6" x2="21" y2="6"/>
        <line x1="3" y1="12" x2="21" y2="12"/>
        <line x1="3" y1="18" x2="21" y2="18"/>
      </svg><span>Ещё</span>`;
      btn.addEventListener('click', openMobDrawer);
      nav.appendChild(btn);
    }


    // ── TELEGRAM MODAL ────────────────────────
    let tgTargetId = null;
    function openTgModal(staffId) {
      tgTargetId = staffId;
      const s = staff.find(x=>x.id===staffId);
      document.getElementById('tg-name-display').textContent = s?.name || '';
      document.getElementById('tg-input').value = s?.tg || '';
      document.getElementById('modal-tg').classList.add('open');
      setTimeout(()=>document.getElementById('tg-input').focus(), 50);
    }
    document.getElementById('tg-modal-close')?.addEventListener('click', ()=>document.getElementById('modal-tg').classList.remove('open'));
    document.getElementById('tg-modal-cancel')?.addEventListener('click', ()=>document.getElementById('modal-tg').classList.remove('open'));
    document.getElementById('modal-tg')?.addEventListener('click', e=>{ if(e.target===document.getElementById('modal-tg')) document.getElementById('modal-tg').classList.remove('open'); });
    document.getElementById('tg-modal-save')?.addEventListener('click', ()=>{
      const val = document.getElementById('tg-input').value.trim().replace('@','');
      if(!val) { toast('Введите username','error'); return; }
      const idx = staff.findIndex(x=>x.id===tgTargetId);
      if(idx>=0) { staff[idx].tg = '@'+val; saveStaff(); renderStaff(); }
      document.getElementById('modal-tg').classList.remove('open');
      toast(`Telegram @${val} сохранён ✓`,'success');
    });

    // ── STAFF QR ──────────────────────────────
    function openStaffQR(staffId) {
      const s = staff.find(x=>x.id===staffId); if(!s) return;
      const r = ROLES[s.role];
      const name = s.name||'—';
      const tg   = s.tg ? `\nTelegram: ${s.tg}` : '';
      const text = `${r?.label||''}: ${name}\n${s.phone||'—'}${tg}`;
      document.getElementById('staff-qr-name').textContent = name;
      document.getElementById('staff-qr-role').textContent = r?.label||'';
      const disp = document.getElementById('staff-qr-display');
      disp.innerHTML = '';
      const img = document.createElement('img');
      img.crossOrigin = 'anonymous';
      img.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(text)}&bgcolor=ffffff&color=111827&qzone=1`;
      img.width = 200; img.height = 200; img.style.borderRadius = '10px';
      disp.appendChild(img);
      document.getElementById('modal-staff-qr').classList.add('open');
    }
    document.getElementById('staff-qr-close')?.addEventListener('click', ()=>document.getElementById('modal-staff-qr').classList.remove('open'));
    document.getElementById('modal-staff-qr')?.addEventListener('click', e=>{ if(e.target===document.getElementById('modal-staff-qr')) document.getElementById('modal-staff-qr').classList.remove('open'); });
    document.getElementById('btn-dl-staff-qr')?.addEventListener('click', ()=>{
      const img = document.getElementById('staff-qr-display').querySelector('img'); if(!img) return;
      const canvas = document.createElement('canvas'); canvas.width=200; canvas.height=200;
      try { canvas.getContext('2d').drawImage(img,0,0); const a=document.createElement('a'); a.href=canvas.toDataURL('image/png'); a.download='staff_qr.png'; a.click(); }
      catch(e){ window.open(img.src,'_blank'); }
      toast('QR скачан ✓','success');
    });

    function renderAll() {
      renderSidebarCounts();
      renderSidebarSquads();
      if(activePage==='dashboard')    renderDashboard();
      if(activePage==='registration') renderRegistration();
      if(activePage==='staff' && currentRole==='chef') renderFoodCalc();
      if(activePage==='kitchen')  renderKitchen();
      // Trigger scroll animations
      setTimeout(observeFadeElements, 100);
    }

    // Scroll-triggered fade-in-up observer
    function observeFadeElements() {
      const els = document.querySelectorAll('.fade-in-up:not(.visible)');
      if(!els.length) return;
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
      }, { threshold: 0.1 });
      els.forEach(el => io.observe(el));
    }

    // Animate stat number counting up
    function animateCount(el, target) {
      if(!el) return;
      const dur = 600, start = Date.now();
      const tick = () => {
        const p = Math.min((Date.now()-start)/dur, 1);
        const ease = 1-Math.pow(1-p, 3);
        el.textContent = Math.round(ease*target);
        if(p<1) requestAnimationFrame(tick);
        else el.textContent = target;
      };
      requestAnimationFrame(tick);
    }

    // ── DEMO DATA ──────────────────────────────
    function addDemoData() {
      const items=[
        ['Иванов','Иван','М','2016-05-15','1','RED'],
        ['Петрова','Анна','Ж','2015-08-22','1','SILVER'],
        ['Сидоров','Максим','М','2014-01-10','1','RED'],
        ['Кузнецова','Ольга','Ж','2017-11-05','2','SILVER'],
        ['Смирнов','Алексей','М','2016-03-30','2','RED'],
        ['Васильева','Мария','Ж','2015-06-12','3','SILVER'],
      ];
      items.forEach(([ln,fn,g,bd,sh,sq])=>{
        children.push({
          id:genId(), shift:sh, squad:sq, gender:g,
          lastName:ln, firstName:fn, middleName:'',
          birthdate:bd, contract:`${~~(Math.random()*9000+1000)}/25`,
          clientType:'Физическое',
          guardian:`Родитель ${ln}`,
          phone:rndPhone(),
          status:Math.random()>.5?'Отправлен':'Не отправлен',
        });
      });
      save();
    }

    // ── ACCORDION ────────────────────────────────
    function initAccordions() {
      [
        ['acc-shifts-hdr',  'acc-shifts-body',  'acc-shifts-arrow'],
        ['acc-squads-hdr',  'acc-squads-body',  'acc-squads-arrow'],
        ['acc-staff-hdr',   'acc-staff-body',   'acc-staff-arrow'],
        ['acc-kitchen-hdr',  'acc-kitchen-body',  'acc-kitchen-arrow'],
      ].forEach(([hdrId, bodyId, arrowId]) => {
        const hdr   = document.getElementById(hdrId);
        const body  = document.getElementById(bodyId);
        const arrow = document.getElementById(arrowId);
        if(!hdr||!body) return;
        hdr.addEventListener('click', () => {
          const open = !body.classList.contains('collapsed');
          body.classList.toggle('collapsed', open);
          arrow?.classList.toggle('open', !open);
        });
      });
    }

    // ── STAFF ─────────────────────────────────
    // ══════════════════════════════════════════
    // FOOD CALCULATOR (Повар)
    // ══════════════════════════════════════════

    // Per child per meal portions (grams or ml)
    const MEALS = [
      {
        id: 'breakfast', name: 'Завтрак', emoji: '🍳', time: '08:00',
        color: '#f97316', timeBg: '#ea580c',
        items: [
          { name: 'Каша (крупа)',   unit: 'г',  perChild: 80  },
          { name: 'Молоко',        unit: 'мл', perChild: 200 },
          { name: 'Масло сл.',     unit: 'г',  perChild: 10  },
          { name: 'Хлеб',         unit: 'г',  perChild: 50  },
          { name: 'Чай / Напиток', unit: 'мл', perChild: 200 },
          { name: 'Сахар',        unit: 'г',  perChild: 15  },
        ]
      },
      {
        id: 'lunch', name: 'Обед', emoji: '🍲', time: '13:00',
        color: '#16a34a', timeBg: '#15803d',
        items: [
          { name: 'Суп (бульон)',  unit: 'мл', perChild: 300 },
          { name: 'Мясо / Курица',unit: 'г',  perChild: 100 },
          { name: 'Гарнир',       unit: 'г',  perChild: 150 },
          { name: 'Салат',        unit: 'г',  perChild: 100 },
          { name: 'Хлеб',         unit: 'г',  perChild: 50  },
          { name: 'Компот / Сок', unit: 'мл', perChild: 200 },
        ]
      },
      {
        id: 'snack', name: 'Полдник', emoji: '🍎', time: '16:00',
        color: '#7c3aed', timeBg: '#6d28d9',
        items: [
          { name: 'Кефир / Молоко',unit: 'мл', perChild: 200 },
          { name: 'Выпечка',       unit: 'г',  perChild: 80  },
          { name: 'Фрукты',        unit: 'г',  perChild: 150 },
        ]
      },
      {
        id: 'dinner', name: 'Ужин', emoji: '🍽️', time: '19:00',
        color: '#2563eb', timeBg: '#1d4ed8',
        items: [
          { name: 'Рыба / Курица', unit: 'г',  perChild: 100 },
          { name: 'Гарнир',       unit: 'г',  perChild: 150 },
          { name: 'Салат',        unit: 'г',  perChild: 80  },
          { name: 'Хлеб',         unit: 'г',  perChild: 40  },
          { name: 'Чай / Напиток',unit: 'мл', perChild: 200 },
        ]
      },
    ];

    // All unique ingredients aggregated
    const ALL_INGREDIENTS = [
      { name: 'Крупа (каша)',    emoji: '🌾', unit: 'кг',  gPerChild: 80  },
      { name: 'Молоко',          emoji: '🥛', unit: 'л',   mlPerChild: 400 },
      { name: 'Мясо / Курица',   emoji: '🥩', unit: 'кг',  gPerChild: 200 },
      { name: 'Рыба',            emoji: '🐟', unit: 'кг',  gPerChild: 100 },
      { name: 'Картофель/Рис',   emoji: '🥔', unit: 'кг',  gPerChild: 300 },
      { name: 'Овощи (салат)',    emoji: '🥗', unit: 'кг',  gPerChild: 180 },
      { name: 'Хлеб',            emoji: '🍞', unit: 'кг',  gPerChild: 140 },
      { name: 'Масло сл.',       emoji: '🧈', unit: 'кг',  gPerChild: 10  },
      { name: 'Сахар',           emoji: '🍬', unit: 'кг',  gPerChild: 15  },
      { name: 'Компот/Сок',      emoji: '🍹', unit: 'л',   mlPerChild: 200 },
      { name: 'Чай / Напиток',   emoji: '🫖', unit: 'л',   mlPerChild: 400 },
      { name: 'Выпечка',         emoji: '🥐', unit: 'кг',  gPerChild: 80  },
      { name: 'Фрукты',          emoji: '🍊', unit: 'кг',  gPerChild: 150 },
      { name: 'Кефир',           emoji: '🥛', unit: 'л',   mlPerChild: 200 },
    ];

    let foodShift = 'all'; // 'all' or '1'-'8'

    function getFoodChildCount() {
      if(foodShift === 'all') return children.length;
      return children.filter(c => String(c.shift) === String(foodShift)).length;
    }

    function fmt(val, unit) {
      if(unit === 'кг' || unit === 'г') {
        const kg = val / 1000;
        return kg >= 1 ? kg.toFixed(1) + ' кг' : val + ' г';
      }
      if(unit === 'л' || unit === 'мл') {
        const l = val / 1000;
        return l >= 1 ? l.toFixed(1) + ' л' : val + ' мл';
      }
      return val + ' ' + unit;
    }

    function renderFoodCalc() {
      const n = getFoodChildCount();

      // Summary
      document.getElementById('fc-children').textContent = n;
      document.getElementById('fc-meals').textContent = MEALS.length;
      document.getElementById('fc-badge').textContent = n + ' детей';

      // Total kg and l per day
      let totalG = 0, totalMl = 0;
      MEALS.forEach(meal => {
        meal.items.forEach(item => {
          if(item.unit === 'г') totalG += item.perChild * n;
          else totalMl += item.perChild * n;
        });
      });
      document.getElementById('fc-total-kg').textContent = (totalG/1000).toFixed(1) + ' кг';
      document.getElementById('fc-total-l').textContent  = (totalMl/1000).toFixed(1) + ' л';

      // Meal breakdown cards
      const grid = document.getElementById('food-meals-grid');
      grid.innerHTML = MEALS.map(meal => `
        <div class="food-meal-card">
          <div class="food-meal-header" style="color:${meal.color}">
            <span>${meal.emoji}</span>
            ${meal.name}
            <span class="food-meal-time" style="background:${meal.timeBg}">${meal.time}</span>
          </div>
          ${meal.items.map(item => {
            const total = item.perChild * n;
            const display = fmt(total, item.unit);
            const isLiq = item.unit === 'мл';
            return `<div class="food-meal-item">
              <span class="food-meal-item-name">${item.name}</span>
              <span class="food-meal-item-amount" style="color:${isLiq?'#2563eb':'#16a34a'}">${display}</span>
            </div>`;
          }).join('')}
        </div>
      `).join('');

      // Ingredients total
      const ingGrid = document.getElementById('food-ing-grid');
      ingGrid.innerHTML = ALL_INGREDIENTS.map(ing => {
        let total, display;
        if(ing.gPerChild !== undefined) {
          total = ing.gPerChild * n;
          display = fmt(total, 'г');
          const color = '#16a34a';
          return `<div class="food-ing-item">
            <div class="food-ing-name"><span>${ing.emoji}</span>${ing.name}</div>
            <div style="text-align:right">
              <div class="food-ing-amount" style="color:${color}">${display}</div>
              <div class="food-ing-unit">${ing.gPerChild}г × ${n}</div>
            </div>
          </div>`;
        } else {
          total = ing.mlPerChild * n;
          display = fmt(total, 'мл');
          const color = '#2563eb';
          return `<div class="food-ing-item">
            <div class="food-ing-name"><span>${ing.emoji}</span>${ing.name}</div>
            <div style="text-align:right">
              <div class="food-ing-amount" style="color:${color}">${display}</div>
              <div class="food-ing-unit">${ing.mlPerChild}мл × ${n}</div>
            </div>
          </div>`;
        }
      }).join('');
    }

    // Food smena tabs
    document.getElementById('food-smena-tabs').addEventListener('click', e => {
      const btn = e.target.closest('.food-smena-tab');
      if(!btn) return;
      foodShift = btn.dataset.fshift;
      document.querySelectorAll('.food-smena-tab').forEach(b =>
        b.classList.toggle('active', b.dataset.fshift === foodShift)
      );
      renderFoodCalc();
    });


    // ══════════════════════════════════════════
    // KITCHEN PAGE — Меню + Продукты
    // ══════════════════════════════════════════

    let MENU_MEALS = [
      {
        id:'breakfast', name:'Завтрак', emoji:'🍳', time:'08:00',
        nameColor:'#f97316', timeBg:'#ea580c',
        courses: [
          { label:'1. Блюда',         emoji:'🥣', dishes:[
              {name:'Каша (крупа)',  perChild:80,  unit:'г'},
              {name:'Молоко',       perChild:200, unit:'мл'},
              {name:'Масло сл.',    perChild:10,  unit:'г'},
          ]},
          { label:'2. Блюда',         emoji:'🥚', dishes:[
              {name:'Яйцо / Омлет', perChild:1,   unit:'шт'},
          ]},
          { label:'3. Десерт',        emoji:'🍯', dishes:[
              {name:'Джем / Мёд',   perChild:20,  unit:'г'},
          ]},
          { label:'4. Дополнительные',emoji:'➕', dishes:[
              {name:'Хлеб',         perChild:50,  unit:'г'},
              {name:'Чай / Напиток',perChild:200, unit:'мл'},
              {name:'Сок',          perChild:150, unit:'мл'},
              {name:'Сахар',        perChild:15,  unit:'г'},
          ]},
        ]
      },
      {
        id:'lunch', name:'Обед', emoji:'🍲', time:'13:00',
        nameColor:'#16a34a', timeBg:'#15803d',
        courses: [
          { label:'1. Блюда',         emoji:'🥣', dishes:[
              {name:'Суп (бульон)',  perChild:300, unit:'мл'},
          ]},
          { label:'2. Блюда',         emoji:'🍗', dishes:[
              {name:'Мясо / Курица', perChild:100, unit:'г'},
              {name:'Гарнир',        perChild:150, unit:'г'},
          ]},
          { label:'3. Десерт',        emoji:'🍮', dishes:[
              {name:'Салат',         perChild:100, unit:'г'},
          ]},
          { label:'4. Дополнительные',emoji:'➕', dishes:[
              {name:'Хлеб',          perChild:50,  unit:'г'},
              {name:'Компот / Сок',  perChild:200, unit:'мл'},
              {name:'Чай',           perChild:150, unit:'мл'},
          ]},
        ]
      },
      {
        id:'snack', name:'Полдник', emoji:'🍎', time:'16:00',
        nameColor:'#7c3aed', timeBg:'#6d28d9',
        courses: [
          { label:'1. Блюда',         emoji:'🥛', dishes:[
              {name:'Кефир / Молоко',perChild:200, unit:'мл'},
          ]},
          { label:'2. Блюда',         emoji:'🥐', dishes:[
              {name:'Выпечка',       perChild:80,  unit:'г'},
          ]},
          { label:'3. Десерт',        emoji:'🍊', dishes:[
              {name:'Фрукты',        perChild:150, unit:'г'},
          ]},
          { label:'4. Дополнительные',emoji:'➕', dishes:[
              {name:'Хлеб',          perChild:30,  unit:'г'},
              {name:'Сок',           perChild:150, unit:'мл'},
              {name:'Чай',           perChild:150, unit:'мл'},
          ]},
        ]
      },
      {
        id:'dinner', name:'Ужин', emoji:'🍽️', time:'19:00',
        nameColor:'#2563eb', timeBg:'#1d4ed8',
        courses: [
          { label:'1. Блюда',         emoji:'🐟', dishes:[
              {name:'Рыба / Курица', perChild:100, unit:'г'},
          ]},
          { label:'2. Блюда',         emoji:'🥗', dishes:[
              {name:'Гарнир',        perChild:150, unit:'г'},
              {name:'Салат',         perChild:80,  unit:'г'},
          ]},
          { label:'3. Десерт',        emoji:'🍮', dishes:[
              {name:'Кисель / Компот',perChild:200, unit:'мл'},
          ]},
          { label:'4. Дополнительные',emoji:'➕', dishes:[
              {name:'Хлеб',          perChild:40,  unit:'г'},
              {name:'Чай / Напиток', perChild:200, unit:'мл'},
              {name:'Сок',           perChild:150, unit:'мл'},
          ]},
        ]
      },
    ];

    let menuShift = 'all';
    let prodShift = 'all';
    let activeKTab = 'menu';
    let editingDish = null; // {mealIdx, courseIdx, dishIdx} — null = new dish

    // ── MENU STORAGE ──────────────────────────
    // Save/load entire MENU_MEALS to localStorage
    function saveMenu() {
      try { localStorage.setItem('hs_menu_v2', JSON.stringify(MENU_MEALS)); } catch(e){}
    }
    function loadMenu() {
      try {
        const s = localStorage.getItem('hs_menu_v2');
        if(s) MENU_MEALS = JSON.parse(s);
      } catch(e){}
    }

    // ── CHILD COUNT ───────────────────────────
    function getKitchenChildCount(shift) {
      if(shift === 'all') return children.length;
      return children.filter(c => String(c.shift) === String(shift)).length;
    }

    function fmtAmt(val, unit) {
      if(unit === 'шт') return val + ' шт';
      if(unit === 'г')  return val >= 1000 ? (val/1000).toFixed(1)+' кг' : val+' г';
      if(unit === 'мл') return val >= 1000 ? (val/1000).toFixed(1)+' л'  : val+' мл';
      return val + ' ' + unit;
    }
    function isLiquid(unit) { return unit === 'мл' || unit === 'л'; }

    // ── MENU STATE ────────────────────────────
    let menuActiveDay   = 1;          // 1–12
    let menuDayDone     = {};         // {shift_day: true} — done days (ptichka)

    function saveMenuState() {
      try { localStorage.setItem('hs_menu_state', JSON.stringify(menuDayDone)); } catch(e){}
    }
    function loadMenuState() {
      try { const s=localStorage.getItem('hs_menu_state'); if(s) menuDayDone=JSON.parse(s); } catch(e){}
    }

    function menuDayKey(shift, day) { return `${shift}_${day}`; }
    function isDayDone(shift, day)  { return !!menuDayDone[menuDayKey(shift, day)]; }
    function toggleDayDone(shift, day) {
      const k = menuDayKey(shift, day);
      if(menuDayDone[k]) delete menuDayDone[k];
      else menuDayDone[k] = true;
      saveMenuState();
      renderMenuTab();
    }

    // ── RENDER MENU TAB ───────────────────────
    function renderMenuTab() {
      const shift = menuShift==='all' ? '1' : menuShift;
      const n = getKitchenChildCount(menuShift);

      // Header info
      document.getElementById('menu-child-count').textContent = n;
      const sh = menuShift==='all' ? 'Все смены' : `Смена ${menuShift} — ${SHIFTS[menuShift]?.name}`;
      document.getElementById('menu-shift-label').textContent = sh;

      const container = document.getElementById('menu-grid');
      container.innerHTML = '';
      container.style.display = 'block'; // override old grid

      // ── LEFT: Days list + RIGHT: Day menu ──
      const wrapper = document.createElement('div');
      wrapper.className = 'menu-v-wrapper';

      // Days sidebar (12 days)
      const daysSide = document.createElement('div');
      daysSide.className = 'menu-days-list';

      for(let d=1; d<=12; d++) {
        const done  = isDayDone(shift, d);
        const isAct = menuActiveDay === d;
        const dayBtn = document.createElement('div');
        dayBtn.className = `menu-day-row${isAct?' active':''}${done?' done':''}`;
        dayBtn.innerHTML = `
          <div class="menu-day-info" data-day="${d}">
            <span class="menu-day-num">${d}-кун</span>
            <span class="menu-day-date">${getDayDate(d)}</span>
          </div>
          <button class="menu-day-check${done?' checked':''}" data-check="${d}" title="${done?'Убрать':'Отметить как выполнено'}">
            ${done ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>` : ''}
          </button>`;

        // Click on day info → select day
        dayBtn.querySelector('.menu-day-info').addEventListener('click', () => {
          menuActiveDay = d;
          renderMenuTab();
        });
        // Click on checkmark → toggle done
        dayBtn.querySelector('.menu-day-check').addEventListener('click', (e) => {
          e.stopPropagation();
          toggleDayDone(shift, d);
        });

        daysSide.appendChild(dayBtn);
      }

      // Right: selected day menu
      const menuSide = document.createElement('div');
      menuSide.className = 'menu-day-content';
      const done = isDayDone(shift, menuActiveDay);

      if(done) {
        // Day is checked — show "done" state
        menuSide.innerHTML = `
          <div class="menu-day-done-state">
            <div class="menu-day-done-icon">✅</div>
            <div class="menu-day-done-title">${menuActiveDay}-кун тугалланди</div>
            <div class="menu-day-done-sub">Меню скрыто. Нажмите ✓ слева чтобы вернуть.</div>
          </div>`;
      } else {
        // Show menu for this day
        const dayHeader = document.createElement('div');
        dayHeader.className = 'menu-day-header';
        dayHeader.innerHTML = `
          <div class="menu-day-header-left">
            <span class="menu-day-header-num">${menuActiveDay}-кун</span>
            <span class="menu-day-header-date">${getDayDate(menuActiveDay)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:12px;color:var(--text-3)">${n} детей</span>
            <button class="menu-day-check-btn" data-check-day="${menuActiveDay}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              Отметить готово
            </button>
          </div>`;
        menuSide.appendChild(dayHeader);

        // 4 meal cards — vertical
        MENU_MEALS.forEach((meal, mi) => {
          const card = document.createElement('div');
          card.className = 'menu-v-card';
          card.setAttribute('data-mi', mi);

          let totalG=0, totalMl=0;
          meal.courses.forEach(co => co.dishes.forEach(d => {
            if(isLiquid(d.unit)) totalMl += d.perChild*n;
            else if(d.unit!=='шт') totalG += d.perChild*n;
          }));
          const totalStr = [totalG>0?fmtAmt(totalG,'г'):'', totalMl>0?fmtAmt(totalMl,'мл'):''].filter(Boolean).join(' + ');

          card.innerHTML = `
            <div class="menu-v-card-header" onclick="openMealEditor(${mi})">
              <div class="menu-v-card-left">
                <span class="menu-v-emoji">${meal.emoji}</span>
                <div>
                  <span class="menu-v-name" style="color:${meal.nameColor}">${meal.name}</span>
                  <span class="menu-v-time" style="background:${meal.timeBg}">${meal.time}</span>
                </div>
              </div>
              <div class="menu-v-total">
                <span style="color:var(--text-3);font-size:11px">итого</span>
                <span style="font-weight:800;font-size:13px">${totalStr}</span>
              </div>
              <span class="menu-edit-hint" style="margin-left:8px">✏️</span>
            </div>
            <div class="menu-v-body">
              ${meal.courses.map(course => `
                <div class="menu-v-course">
                  <div class="menu-v-course-label">
                    <span>${course.emoji} ${course.label}</span>
                  </div>
                  ${course.dishes.map(d => {
                    const total = d.perChild*n;
                    const cls = isLiquid(d.unit)?'menu-dish-liq':'menu-dish-solid';
                    return `<div class="menu-dish-item">
                      <span class="menu-dish-name">${d.name}</span>
                      <span class="menu-dish-amount ${cls}">${fmtAmt(total,d.unit)}</span>
                    </div>`;
                  }).join('')}
                </div>`).join('')}
            </div>`;

          menuSide.appendChild(card);
        });

        // Bind check button in header
        setTimeout(() => {
          menuSide.querySelector('.menu-day-check-btn')?.addEventListener('click', () => {
            toggleDayDone(shift, menuActiveDay);
          });
        }, 0);
      }

      wrapper.appendChild(daysSide);
      wrapper.appendChild(menuSide);
      container.appendChild(wrapper);
    }

    function getDayDate(day) {
      // Generate a plausible date — starts from today's month
      const base = new Date();
      base.setDate(base.getDate() - base.getDay() + 1 + (day-1)); // Mon + offset
      return base.toLocaleDateString('ru', {day:'numeric', month:'short'});
    }

    // ── MEAL FULL EDITOR MODAL ────────────────
    let editingMealIdx = null;

    function openMealEditor(mi) {
      editingMealIdx = mi;
      renderMealEditorModal();
      document.getElementById('modal-meal-editor').classList.add('open');
    }

    function renderMealEditorModal() {
      const mi   = editingMealIdx;
      const meal = JSON.parse(JSON.stringify(MENU_MEALS[mi])); // work on copy shown live
      const n    = getKitchenChildCount(menuShift);

      document.getElementById('meal-editor-title').textContent = `✏️ ${meal.name}`;

      let html = `
        <div class="me-meal-name-row">
          <div class="fgroup" style="flex:1">
            <label>Название приёма пищи</label>
            <input type="text" id="me-meal-name" value="${meal.name}" placeholder="Завтрак...">
          </div>
          <div class="fgroup" style="width:90px">
            <label>Время</label>
            <input type="text" id="me-meal-time" value="${meal.time}" placeholder="08:00">
          </div>
        </div>`;

      meal.courses.forEach((course, ci) => {
        html += `<div class="me-course-block" data-ci="${ci}">
          <div class="me-course-header">
            <span>${course.emoji}</span>
            <input type="text" class="me-course-name" data-ci="${ci}" value="${course.label}" placeholder="Название раздела">
            <button class="me-add-dish-btn" data-ci="${ci}" title="Добавить блюдо">+ Добавить блюдо</button>
          </div>
          <div class="me-dishes-list">`;

        course.dishes.forEach((d, di) => {
          const total = fmtAmt(d.perChild*n, d.unit);
          html += `<div class="me-dish-row" data-ci="${ci}" data-di="${di}">
            <input type="text"   class="me-dish-name"   data-ci="${ci}" data-di="${di}" value="${d.name}" placeholder="Название блюда">
            <input type="number" class="me-dish-amount" data-ci="${ci}" data-di="${di}" value="${d.perChild}" min="1" max="9999" style="width:70px">
            <select class="me-dish-unit" data-ci="${ci}" data-di="${di}">
              <option value="г"  ${d.unit==='г' ?'selected':''}>г</option>
              <option value="мл" ${d.unit==='мл'?'selected':''}>мл</option>
              <option value="шт" ${d.unit==='шт'?'selected':''}>шт</option>
            </select>
            <span class="me-dish-total">${total}</span>
            <button class="me-dish-del" data-ci="${ci}" data-di="${di}" title="Удалить">✕</button>
          </div>`;
        });

        html += `</div></div>`;
      });

      document.getElementById('meal-editor-body').innerHTML = html;

      // Update totals live as user types
      document.getElementById('meal-editor-body').querySelectorAll('.me-dish-amount,.me-dish-unit').forEach(el => {
        el.addEventListener('input', () => updateMeTotal(el, n));
        el.addEventListener('change', () => updateMeTotal(el, n));
      });

      // Add dish buttons
      document.getElementById('meal-editor-body').querySelectorAll('.me-add-dish-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const ci = parseInt(btn.dataset.ci);
          MENU_MEALS[editingMealIdx].courses[ci].dishes.push({name:'Новое блюдо', perChild:100, unit:'г'});
          renderMealEditorModal();
        });
      });

      // Delete dish buttons
      document.getElementById('meal-editor-body').querySelectorAll('.me-dish-del').forEach(btn => {
        btn.addEventListener('click', () => {
          const ci = parseInt(btn.dataset.ci);
          const di = parseInt(btn.dataset.di);
          if(MENU_MEALS[editingMealIdx].courses[ci].dishes.length <= 1) {
            toast('Минимум 1 блюдо','error'); return;
          }
          MENU_MEALS[editingMealIdx].courses[ci].dishes.splice(di, 1);
          renderMealEditorModal();
        });
      });
    }

    function updateMeTotal(el, n) {
      const row    = el.closest('.me-dish-row');
      const amount = parseFloat(row.querySelector('.me-dish-amount').value) || 0;
      const unit   = row.querySelector('.me-dish-unit').value;
      const total  = row.querySelector('.me-dish-total');
      if(total) total.textContent = fmtAmt(amount*n, unit);
    }

    function saveMealEditor() {
      const mi   = editingMealIdx;
      const body = document.getElementById('meal-editor-body');

      // Meal name + time
      const newName = document.getElementById('me-meal-name').value.trim();
      const newTime = document.getElementById('me-meal-time').value.trim();
      if(newName) MENU_MEALS[mi].name = newName;
      if(newTime) MENU_MEALS[mi].time = newTime;

      // Courses
      MENU_MEALS[mi].courses.forEach((course, ci) => {
        const nameEl = body.querySelector(`.me-course-name[data-ci="${ci}"]`);
        if(nameEl && nameEl.value.trim()) MENU_MEALS[mi].courses[ci].label = nameEl.value.trim();

        course.dishes.forEach((dish, di) => {
          const nameEl   = body.querySelector(`.me-dish-name[data-ci="${ci}"][data-di="${di}"]`);
          const amountEl = body.querySelector(`.me-dish-amount[data-ci="${ci}"][data-di="${di}"]`);
          const unitEl   = body.querySelector(`.me-dish-unit[data-ci="${ci}"][data-di="${di}"]`);
          if(nameEl)   MENU_MEALS[mi].courses[ci].dishes[di].name     = nameEl.value.trim()||dish.name;
          if(amountEl) MENU_MEALS[mi].courses[ci].dishes[di].perChild = parseFloat(amountEl.value)||dish.perChild;
          if(unitEl)   MENU_MEALS[mi].courses[ci].dishes[di].unit     = unitEl.value;
        });
      });

      saveMenu();
      document.getElementById('modal-meal-editor').classList.remove('open');
      renderMenuTab();
      if(activeKTab==='products') renderProductsTab();
      toast('Сохранено ✓','success');
    }

    document.getElementById('modal-meal-editor')?.addEventListener('click', e => {
      if(e.target===document.getElementById('modal-meal-editor'))
        document.getElementById('modal-meal-editor').classList.remove('open');
    });
    document.getElementById('meal-editor-close')?.addEventListener('click',  ()=>document.getElementById('modal-meal-editor').classList.remove('open'));
    document.getElementById('meal-editor-cancel')?.addEventListener('click', ()=>document.getElementById('modal-meal-editor').classList.remove('open'));
    document.getElementById('meal-editor-save')?.addEventListener('click', saveMealEditor);
    window.openMealEditor = openMealEditor;

    // ── RENDER PRODUCTS TAB ───────────────────
    function renderProductsTab() {
      const n = getKitchenChildCount(prodShift);
      document.getElementById('prod-badge').textContent = n + ' детей';

      let totalG = 0, totalMl = 0;
      MENU_MEALS.forEach(meal => meal.courses.forEach(course => course.dishes.forEach(d => {
        const t = d.perChild * n;
        if(d.unit==='г') totalG += t;
        else if(d.unit==='мл') totalMl += t;
      })));

      document.getElementById('prod-summary-row').innerHTML = `
        <div class="food-sum-card food-sum-main">
          <div class="food-sum-icon">👶</div>
          <div class="food-sum-num" style="color:#ea580c">${n}</div>
          <div class="food-sum-label">Детей</div>
        </div>
        <div class="food-sum-card">
          <div class="food-sum-icon">⚖️</div>
          <div class="food-sum-num">${(totalG/1000).toFixed(1)} кг</div>
          <div class="food-sum-label">Твёрдых продуктов</div>
        </div>
        <div class="food-sum-card">
          <div class="food-sum-icon">💧</div>
          <div class="food-sum-num">${(totalMl/1000).toFixed(1)} л</div>
          <div class="food-sum-label">Жидкостей</div>
        </div>
        <div class="food-sum-card">
          <div class="food-sum-icon">🥣</div>
          <div class="food-sum-num">4</div>
          <div class="food-sum-label">Приёмов пищи</div>
        </div>`;

      const ingMap = {};
      MENU_MEALS.forEach(meal => meal.courses.forEach(course => course.dishes.forEach(d => {
        const key = d.name + '||' + d.unit;
        if(!ingMap[key]) ingMap[key] = {name:d.name, unit:d.unit, perChild:d.perChild, total:0};
        else ingMap[key].perChild += d.perChild;
        ingMap[key].total += d.perChild * n;
      })));

      const emojis = {
        'Каша (крупа)':'🌾','Молоко':'🥛','Масло сл.':'🧈','Яйцо / Омлет':'🥚',
        'Джем / Мёд':'🍯','Хлеб':'🍞','Чай / Напиток':'🫖','Сок':'🍹','Сахар':'🍬',
        'Суп (бульон)':'🥣','Мясо / Курица':'🥩','Гарнир':'🥔','Салат':'🥗',
        'Компот / Сок':'🍹','Чай':'🫖','Кефир / Молоко':'🥛','Выпечка':'🥐',
        'Фрукты':'🍊','Рыба / Курица':'🐟','Кисель / Компот':'🍹',
      };

      const ings = Object.values(ingMap).sort((a,b)=>b.total-a.total);
      document.getElementById('prod-ing-grid').innerHTML = ings.map(ing => {
        const disp  = fmtAmt(ing.total, ing.unit);
        const color = isLiquid(ing.unit) ? '#2563eb' : ing.unit==='шт' ? '#f97316' : '#16a34a';
        const icon  = emojis[ing.name] || '🍴';
        return `<div class="food-ing-item">
          <div class="food-ing-name"><span>${icon}</span>${ing.name}</div>
          <div style="text-align:right">
            <div class="food-ing-amount" style="color:${color}">${disp}</div>
            <div class="food-ing-unit">${ing.perChild}${ing.unit} × ${n}</div>
          </div>
        </div>`;
      }).join('');
    }

    function renderKitchen() {
      if(activeKTab==='menu')      renderMenuTab();
      else if(activeKTab==='products')  renderProductsTab();
      else if(activeKTab==='income')    renderIncome();
      else if(activeKTab==='remains')   renderRemains();
      else if(activeKTab==='spoilage')  renderSpoilage();
    }

    // Kitchen inner tabs
    document.querySelectorAll('.kitchen-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeKTab = btn.dataset.ktab;
        document.querySelectorAll('.kitchen-tab').forEach(b => b.classList.toggle('active', b.dataset.ktab===activeKTab));
        document.querySelectorAll('.kitchen-tab-content').forEach(el => el.classList.toggle('active', el.id===`ktab-${activeKTab}`));
        renderKitchen();
      });
    });

    // Menu smena tabs
    document.getElementById('menu-smena-tabs')?.addEventListener('click', e => {
      const btn = e.target.closest('.food-smena-tab'); if(!btn) return;
      menuShift = btn.dataset.mshift;
      document.querySelectorAll('#menu-smena-tabs .food-smena-tab').forEach(b =>
        b.classList.toggle('active', b.dataset.mshift===menuShift));
      renderMenuTab();
    });

    // Products smena tabs
    document.getElementById('prod-smena-tabs')?.addEventListener('click', e => {
      const btn = e.target.closest('.food-smena-tab'); if(!btn) return;
      prodShift = btn.dataset.pshift;
      document.querySelectorAll('#prod-smena-tabs .food-smena-tab').forEach(b =>
        b.classList.toggle('active', b.dataset.pshift===prodShift));
      renderProductsTab();
    });

    // Kitchen sidebar buttons
    document.querySelectorAll('.kitchen-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeKTab = btn.dataset.kitchen;
        switchPage('kitchen');
        document.querySelectorAll('.kitchen-tab').forEach(b => b.classList.toggle('active', b.dataset.ktab===activeKTab));
        document.querySelectorAll('.kitchen-tab-content').forEach(el => el.classList.toggle('active', el.id===`ktab-${activeKTab}`));
        renderKitchen();
      });
    });

    // ── PRODUCT CATALOG ──────────────────────
    const PRODUCT_CATALOG = [
      { id:'p01', name:'Говядина',       emoji:'🥩', unit:'кг', category:'Мясо'     },
      { id:'p02', name:'Курица',         emoji:'🍗', unit:'кг', category:'Мясо'     },
      { id:'p03', name:'Рыба',           emoji:'🐟', unit:'кг', category:'Рыба'     },
      { id:'p04', name:'Фарш',           emoji:'🥩', unit:'кг', category:'Мясо'     },
      { id:'p05', name:'Колбаса',        emoji:'🌭', unit:'кг', category:'Мясо'     },
      { id:'p06', name:'Картофель',      emoji:'🥔', unit:'кг', category:'Овощи'    },
      { id:'p07', name:'Морковь',        emoji:'🥕', unit:'кг', category:'Овощи'    },
      { id:'p08', name:'Лук репчатый',   emoji:'🧅', unit:'кг', category:'Овощи'    },
      { id:'p09', name:'Капуста',        emoji:'🥬', unit:'кг', category:'Овощи'    },
      { id:'p10', name:'Помидор',        emoji:'🍅', unit:'кг', category:'Овощи'    },
      { id:'p11', name:'Огурец',         emoji:'🥒', unit:'кг', category:'Овощи'    },
      { id:'p12', name:'Мука',           emoji:'🌾', unit:'кг', category:'Сыпучие'  },
      { id:'p13', name:'Рис',            emoji:'🍚', unit:'кг', category:'Сыпучие'  },
      { id:'p14', name:'Гречка',         emoji:'🌰', unit:'кг', category:'Сыпучие'  },
      { id:'p15', name:'Макароны',       emoji:'🍝', unit:'кг', category:'Сыпучие'  },
      { id:'p16', name:'Сахар',          emoji:'🍬', unit:'кг', category:'Сыпучие'  },
      { id:'p17', name:'Соль',           emoji:'🧂', unit:'кг', category:'Сыпучие'  },
      { id:'p18', name:'Масло подсолн.', emoji:'🫙', unit:'л',  category:'Масла'    },
      { id:'p19', name:'Масло сливочн.', emoji:'🧈', unit:'кг', category:'Масла'    },
      { id:'p20', name:'Молоко',         emoji:'🥛', unit:'л',  category:'Молочные' },
      { id:'p21', name:'Кефир',          emoji:'🥛', unit:'л',  category:'Молочные' },
      { id:'p22', name:'Яйца',           emoji:'🥚', unit:'шт', category:'Молочные' },
      { id:'p23', name:'Сыр',            emoji:'🧀', unit:'кг', category:'Молочные' },
      { id:'p24', name:'Хлеб белый',     emoji:'🍞', unit:'шт', category:'Выпечка'  },
      { id:'p25', name:'Хлеб чёрный',    emoji:'🍞', unit:'шт', category:'Выпечка'  },
      { id:'p26', name:'Чай',            emoji:'🫖', unit:'кг', category:'Напитки'  },
      { id:'p27', name:'Сок',            emoji:'🍹', unit:'л',  category:'Напитки'  },
      { id:'p28', name:'Компот',         emoji:'🍵', unit:'л',  category:'Напитки'  },
      { id:'p29', name:'Фрукты',         emoji:'🍊', unit:'кг', category:'Фрукты'   },
      { id:'p30', name:'Зелень',         unit:'кг', category:'Овощи'    },
    ];
    const CATALOG_CATEGORIES = [...new Set(PRODUCT_CATALOG.map(p=>p.category))];
    let incomeCatFilter = 'all';
    let incomeQuickProduct = null;

    // ── RENDER ПРИХОД ─────────────────────────
    function renderIncome() {
      const tbody = document.getElementById('income-tbody');
      const empty  = document.getElementById('income-empty');
      const totalKg = stockIncome.reduce((s,e)=>s+(['кг','л'].includes(e.unit)?parseFloat(e.amount)||0:0),0);

      document.getElementById('income-summary').innerHTML = `
        <div class="stock-sum-card"><span class="stock-sum-icon">📥</span><div>
          <div class="stock-sum-num ktab-income-accent">${stockIncome.length}</div>
          <div class="stock-sum-label">Записей прихода</div></div></div>
        <div class="stock-sum-card"><span class="stock-sum-icon">⚖️</span><div>
          <div class="stock-sum-num ktab-income-accent">${totalKg.toFixed(1)}</div>
          <div class="stock-sum-label">кг / л поступило</div></div></div>
        <div class="stock-sum-card"><span class="stock-sum-icon">📅</span><div>
          <div class="stock-sum-num" style="font-size:14px;color:var(--text-2)">${stockIncome.slice(-1)[0]?.date||'—'}</div>
          <div class="stock-sum-label">Последний приход</div></div></div>`;

      // Category filter bar
      const catHtml = `
        <div class="income-cat-bar">
          <button class="income-cat-btn ${incomeCatFilter==='all'?'active':''}" data-cat="all">Все</button>
          ${CATALOG_CATEGORIES.map(cat=>
            `<button class="income-cat-btn ${incomeCatFilter===cat?'active':''}" data-cat="${cat}">${cat}</button>`
          ).join('')}
        </div>
        <div class="income-products-grid" id="income-products-grid">
          ${PRODUCT_CATALOG.filter(p=>incomeCatFilter==='all'||p.category===incomeCatFilter).map((p,pi)=>{
            const last = stockIncome.filter(e=>e.product===p.name).slice(-1)[0];
            return `<div class="income-product-tile" data-pid="${p.id}" data-pname="${p.name}" data-punit="${p.unit}" style="animation-delay:${pi*0.02}s">
              <div class="ipt-emoji">${p.emoji}</div>
              <div class="ipt-info">
                <div class="ipt-name">${p.name}</div>
                <div class="ipt-cat">${p.category}</div>
              </div>
              ${last
                ? `<div class="ipt-last">+${last.amount} ${last.unit}<span>${last.date}</span></div>`
                : `<div class="ipt-last empty">Нет данных</div>`}
              <button class="ipt-add-btn">+ Приход</button>
            </div>`;
          }).join('')}
        </div>`;

      document.getElementById('income-catalog-area').innerHTML = catHtml;
      document.getElementById('income-history-label').innerHTML = `
        <div class="income-history-header">
          <span>📋 История приходов</span>
          <button class="btn-add" id="btn-add-income-manual" style="width:auto;padding:7px 16px;font-size:12px">+ Ручной ввод</button>
        </div>`;

      // Bind category buttons
      document.querySelectorAll('.income-cat-btn').forEach(btn=>{
        btn.addEventListener('click',()=>{ incomeCatFilter=btn.dataset.cat; renderIncome(); });
      });
      // Bind tile buttons
      document.querySelectorAll('.income-product-tile').forEach(tile=>{
        tile.querySelector('.ipt-add-btn').addEventListener('click', e=>{
          e.stopPropagation();
          incomeQuickProduct = { name: tile.dataset.pname, unit: tile.dataset.punit };
          openStockModal('income', null);
        });
      });
      document.getElementById('btn-add-income-manual')?.addEventListener('click',()=>{
        incomeQuickProduct=null; openStockModal('income',null);
      });

      // History table
      if(!stockIncome.length){ tbody.innerHTML=''; empty.classList.add('show'); return; }
      empty.classList.remove('show');
      const sorted = [...stockIncome].reverse();
      tbody.innerHTML = sorted.map((e,i)=>{
        const prod = PRODUCT_CATALOG.find(p=>p.name===e.product);
        return `<tr>
          <td class="td-num">${sorted.length-i}</td>
          <td><div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:18px">${prod?.emoji||'📦'}</span>
            <span style="font-weight:700">${e.product}</span>
          </div></td>
          <td style="font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:#16a34a">${e.amount}</td>
          <td><span style="display:inline-block;padding:3px 12px;border-radius:20px;background:#dcfce7;color:#16a34a;font-size:12px;font-weight:800">${e.unit}</span></td>
          <td style="color:var(--text-2);font-size:13px">${e.date||'—'}</td>
          <td style="font-size:13px;font-weight:600">${e.extra||'—'}</td>
          <td style="color:var(--text-3);font-size:12px">${e.note||'—'}</td>
          <td>${stockActionsHtml('income',e.id)}</td>
        </tr>`;
      }).join('');
      bindStockActions(tbody);
    }

    // ══════════════════════════════════════════
    // ══════════════════════════════════════════
    // СКЛАД: Приход → Остаток → Порча
    // Логика:
    //  • Приход: добавляем товар на склад
    //  • Остаток: автоматически = сумма Приходов - сумма Порчи
    //  • Порча: списываем из Остатка (нельзя списать больше чем есть)
    // ══════════════════════════════════════════

    let stockIncome   = []; // Приход — история поступлений
    let stockSpoilage = []; // Порча — история списаний
    let editingStockId   = null;
    let activeStockType  = 'income';

    function saveStock() {
      try {
        localStorage.setItem('hs_stock', JSON.stringify({ income: stockIncome, spoilage: stockSpoilage }));
      } catch(e){}
    }
    function loadStock() {
      try {
        const s = localStorage.getItem('hs_stock');
        if(s) {
          const d = JSON.parse(s);
          stockIncome   = d.income   || [];
          stockSpoilage = d.spoilage || [];
          // migrate old format
          if(d.remains) {} // ignore old remains
        }
      } catch(e){}
    }

    // ── COMPUTED ОСТАТОК ──────────────────────
    // Auto-calculates current stock per product from income - spoilage
    function getRemains() {
      const map = {};
      // Add from Приход
      stockIncome.forEach(e => {
        const key = e.product + '||' + e.unit;
        if(!map[key]) map[key] = { product: e.product, unit: e.unit, total: 0, lastDate: e.date };
        map[key].total += parseFloat(e.amount)||0;
        if(e.date > (map[key].lastDate||'')) map[key].lastDate = e.date;
      });
      // Subtract Порча
      stockSpoilage.forEach(e => {
        const key = e.product + '||' + e.unit;
        if(map[key]) map[key].total -= parseFloat(e.amount)||0;
      });
      return Object.values(map).filter(r => r.total > 0);
    }

    // ── STOCK MODAL ───────────────────────────
    const STOCK_CFG = {
      income:   { title:'📥 Приход товара',  color:'#16a34a', amtLabel:'Количество', extraLabel:'Поставщик', noteLbl:'Примечание' },
      spoilage: { title:'⚠️ Списать / Порча', color:'#dc2626', amtLabel:'Количество (списать)', extraLabel:'Причина', noteLbl:'Ответственный' },
    };

    function openStockModal(type, editId) {
      activeStockType = type;
      editingStockId  = editId || null;
      const cfg = STOCK_CFG[type] || STOCK_CFG.income;

      document.getElementById('stock-modal-title').textContent = cfg.title;
      document.getElementById('stock-save').style.background   = cfg.color;
      document.getElementById('stock-amount-label').textContent = cfg.amtLabel;
      document.getElementById('stock-extra-label').textContent  = cfg.extraLabel;
      document.getElementById('stock-extra').placeholder = type==='income' ? 'Название поставщика' : 'Истёк срок / Испорчен / Разбито...';
      document.getElementById('stock-note-label').textContent   = cfg.noteLbl;

      // Product autocomplete — for spoilage show only products IN stock
      const dl = document.getElementById('stock-products-list');
      if(type === 'spoilage') {
        const remains = getRemains();
        dl.innerHTML = remains.map(r=>`<option value="${r.product}">`).join('');
      } else {
        const known = new Set();
        PRODUCT_CATALOG.forEach(p => known.add(p.name));
        stockIncome.forEach(e => known.add(e.product));
        dl.innerHTML = [...known].map(p=>`<option value="${p}">`).join('');
      }

      const today = new Date().toISOString().split('T')[0];

      if(editId) {
        const arr = type==='income' ? stockIncome : stockSpoilage;
        const e = arr.find(x=>x.id===editId);
        if(e) {
          document.getElementById('stock-product').value = e.product||'';
          document.getElementById('stock-amount').value  = e.amount||'';
          document.getElementById('stock-unit').value    = e.unit||'кг';
          document.getElementById('stock-date').value    = e.date||today;
          document.getElementById('stock-extra').value   = e.extra||'';
          document.getElementById('stock-note').value    = e.note||'';
        }
      } else {
        ['stock-product','stock-amount','stock-extra','stock-note'].forEach(id=>document.getElementById(id).value='');
        document.getElementById('stock-unit').value = 'кг';
        document.getElementById('stock-date').value = today;
        if(type==='income' && incomeQuickProduct) {
          document.getElementById('stock-product').value = incomeQuickProduct.name;
          document.getElementById('stock-unit').value    = incomeQuickProduct.unit;
        }
      }

      document.getElementById('modal-stock').classList.add('open');
      document.getElementById('stock-product').focus();
    }

    document.getElementById('modal-stock')?.addEventListener('click', e=>{
      if(e.target===document.getElementById('modal-stock')) document.getElementById('modal-stock').classList.remove('open');
    });
    ['stock-close','stock-cancel'].forEach(id=>{
      document.getElementById(id)?.addEventListener('click', ()=>document.getElementById('modal-stock').classList.remove('open'));
    });

    document.getElementById('stock-save')?.addEventListener('click', ()=>{
      const product = document.getElementById('stock-product').value.trim();
      if(!product) { toast('Введите название продукта','error'); return; }
      const amount  = parseFloat(document.getElementById('stock-amount').value)||0;
      const unit    = document.getElementById('stock-unit').value;
      const date    = document.getElementById('stock-date').value;
      const extra   = document.getElementById('stock-extra').value.trim();
      const note    = document.getElementById('stock-note').value.trim();

      // Spoilage: check if enough in stock
      if(activeStockType === 'spoilage') {
        const remains = getRemains();
        const cur = remains.find(r => r.product===product && r.unit===unit);
        const available = cur?.total || 0;
        const curId = editingStockId;
        // Subtract current edit amount if editing
        const editOld = curId ? stockSpoilage.find(x=>x.id===curId)?.amount||0 : 0;
        if(amount > available + editOld) {
          toast(`На складе только ${available} ${unit} · нельзя списать больше`, 'error');
          return;
        }
      }

      const entry = { id: editingStockId||genId(), product, amount, unit, date, extra, note };
      const arr   = activeStockType==='income' ? stockIncome : stockSpoilage;

      if(editingStockId) {
        const idx = arr.findIndex(x=>x.id===editingStockId);
        if(idx>=0) arr[idx]=entry;
      } else {
        arr.push(entry);
      }

      saveStock();
      document.getElementById('modal-stock').classList.remove('open');
      renderKitchen();

      if(activeStockType==='income') {
        toast(`${product} складга қабул қилинди ✓`, 'success');
      } else {
        toast(`${product} — ${amount} ${unit} списано ✓`, 'info');
      }
    });

    function stockActionsHtml(type, id) {
      return `<div class="row-actions" style="opacity:1;gap:4px">
        <button class="act-btn act-edit" data-stype="${type}" data-sid="${id}">✏️</button>
        <button class="act-btn act-del"  data-stype="${type}" data-sid="${id}">🗑️</button>
      </div>`;
    }

    function bindStockActions(tbody) {
      tbody.querySelectorAll('[data-stype]').forEach(btn => {
        btn.addEventListener('click', e => {
          const type = btn.dataset.stype;
          const id   = btn.dataset.sid;
          if(btn.classList.contains('act-del')) {
            const arr = type==='income' ? stockIncome : stockSpoilage;
            const e2 = arr.find(x=>x.id===id);
            if(e2 && confirm(`Удалить «${e2.product}»?`)) {
              if(type==='income')   stockIncome   = stockIncome.filter(x=>x.id!==id);
              if(type==='spoilage') stockSpoilage = stockSpoilage.filter(x=>x.id!==id);
              saveStock(); renderKitchen(); toast('Удалено','error');
            }
          } else {
            openStockModal(type, id);
          }
        });
      });
    }

    function renderStock(type) {
      if(type==='income')   renderIncome();
      else if(type==='remains')  renderRemains();
      else if(type==='spoilage') renderSpoilage();
    }

    // ── ОСТАТОК (computed, read-only) ─────────
    function renderRemains() {
      const tbody = document.getElementById('remains-tbody');
      const empty = document.getElementById('remains-empty');
      const remains = getRemains();
      const n = children.length;
      const low = remains.filter(r => r.total < 5).length;

      document.getElementById('remains-summary').innerHTML = `
        <div class="stock-sum-card"><span class="stock-sum-icon">🗂️</span><div>
          <div class="stock-sum-num ktab-remains-accent">${remains.length}</div>
          <div class="stock-sum-label">Позиций на складе</div></div></div>
        <div class="stock-sum-card"><span class="stock-sum-icon">✅</span><div>
          <div class="stock-sum-num" style="color:#16a34a">${remains.filter(r=>r.total>=5).length}</div>
          <div class="stock-sum-label">В норме</div></div></div>
        <div class="stock-sum-card"><span class="stock-sum-icon">⚠️</span><div>
          <div class="stock-sum-num" style="color:#dc2626">${low}</div>
          <div class="stock-sum-label">Заканчивается (&lt; 5)</div></div></div>`;

      if(!remains.length) { tbody.innerHTML=''; empty.classList.add('show'); return; }
      empty.classList.remove('show');

      // Sort: low stock first
      remains.sort((a,b) => a.total - b.total);
      tbody.innerHTML = remains.map((r,i) => {
        const prod = PRODUCT_CATALOG.find(p=>p.name===r.product);
        const pct  = Math.min(100, (r.total / 50) * 100);
        const barColor = r.total < 5 ? '#dc2626' : r.total < 15 ? '#f97316' : '#16a34a';
        const badge = r.total < 5
          ? `<span style="padding:2px 8px;border-radius:20px;background:#fee2e2;color:#dc2626;font-size:10px;font-weight:800">⚠️ Мало</span>`
          : r.total < 15
          ? `<span style="padding:2px 8px;border-radius:20px;background:#ffedd5;color:#ea580c;font-size:10px;font-weight:800">⚡ Пополнить</span>`
          : `<span style="padding:2px 8px;border-radius:20px;background:#dcfce7;color:#16a34a;font-size:10px;font-weight:800">✓ Норма</span>`;
        return `<tr>
          <td class="td-num">${i+1}</td>
          <td><div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:18px">${prod?.emoji||'📦'}</span>
            <span style="font-weight:700">${r.product}</span>
          </div></td>
          <td>
            <div style="font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:${barColor}">${r.total.toFixed(1)}</div>
            <div style="width:80px;height:5px;background:#e5e7eb;border-radius:3px;margin-top:4px">
              <div style="width:${pct}%;height:5px;background:${barColor};border-radius:3px;transition:width .4s ease"></div>
            </div>
          </td>
          <td><span style="padding:3px 12px;border-radius:20px;background:#dbeafe;color:#2563eb;font-size:12px;font-weight:800">${r.unit}</span></td>
          <td>${badge}</td>
          <td style="color:var(--text-3);font-size:12px">${r.lastDate||'—'}</td>
          <td>
            <button class="act-btn act-edit" style="white-space:nowrap;opacity:1"
              onclick="openStockModal('spoilage');document.getElementById('stock-product').value='${r.product}';document.getElementById('stock-unit').value='${r.unit}'">
              ➖ Списать
            </button>
          </td>
        </tr>`;
      }).join('');
    }

    // ── ПОРЧА (history of spoilage) ───────────
    function renderSpoilage() {
      const tbody = document.getElementById('spoilage-tbody');
      const empty = document.getElementById('spoilage-empty');
      const total = stockSpoilage.reduce((s,e)=>s+(parseFloat(e.amount)||0),0);
      const today = new Date().toISOString().split('T')[0];
      const todayCnt = stockSpoilage.filter(e=>e.date===today).length;

      document.getElementById('spoilage-summary').innerHTML = `
        <div class="stock-sum-card"><span class="stock-sum-icon">⚠️</span><div>
          <div class="stock-sum-num ktab-spoilage-accent">${stockSpoilage.length}</div>
          <div class="stock-sum-label">Случаев списания</div></div></div>
        <div class="stock-sum-card"><span class="stock-sum-icon">📉</span><div>
          <div class="stock-sum-num ktab-spoilage-accent">${total.toFixed(1)}</div>
          <div class="stock-sum-label">Всего списано (ед.)</div></div></div>
        <div class="stock-sum-card"><span class="stock-sum-icon">📅</span><div>
          <div class="stock-sum-num" style="color:#f97316">${todayCnt}</div>
          <div class="stock-sum-label">Сегодня списано</div></div></div>`;

      if(!stockSpoilage.length) { tbody.innerHTML=''; empty.classList.add('show'); return; }
      empty.classList.remove('show');

      const sorted = [...stockSpoilage].reverse();
      tbody.innerHTML = sorted.map((e,i) => {
        const prod = PRODUCT_CATALOG.find(p=>p.name===e.product);
        return `<tr>
          <td class="td-num">${sorted.length-i}</td>
          <td><div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:18px">${prod?.emoji||'📦'}</span>
            <span style="font-weight:700">${e.product}</span>
          </div></td>
          <td style="font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:#dc2626">${e.amount}</td>
          <td><span style="padding:3px 12px;border-radius:20px;background:#fee2e2;color:#dc2626;font-size:12px;font-weight:800">${e.unit}</span></td>
          <td style="color:var(--text-2);font-size:13px">${e.date||'—'}</td>
          <td style="font-size:12px;font-weight:600;color:#f97316">${e.extra||'—'}</td>
          <td style="color:var(--text-3);font-size:12px">${e.note||'—'}</td>
          <td>${stockActionsHtml('spoilage',e.id)}</td>
        </tr>`;
      }).join('');
      bindStockActions(tbody);
    }

    document.getElementById('btn-add-income')?.addEventListener('click', ()=>{ incomeQuickProduct=null; openStockModal('income',null); });
    document.getElementById('btn-add-spoilage')?.addEventListener('click', ()=>openStockModal('spoilage',null));



    const ROLES = {
      vojaty:   { label:'Вожатый',         color:'#7ac000' },
      chef:     { label:'Повар',           color:'#f97316' },
      admin:    { label:'Администратор',   color:'#3b82f6' },
      security: { label:'Охрана',          color:'#6b7280' },
      cleaner:  { label:'Уборщица',        color:'#a855f7' },
    };

    let staff = [];
    let currentRole = 'vojaty';
    let editingStaffId = null;

    function saveStaff() { try { localStorage.setItem('hs_staff', JSON.stringify(staff)); } catch(e){} }
    function loadStaff() { try { const s=localStorage.getItem('hs_staff'); if(s) staff=JSON.parse(s); } catch(e){} }

    function switchStaffRole(role) {
      currentRole = role;
      const r = ROLES[role];
      document.getElementById('staff-hero-icon').textContent = r.label[0];
      document.getElementById('staff-hero-title').textContent = r.label;
      document.getElementById('staff-empty-icon').textContent = '—';
      const heroGrad = r.color.startsWith('#')
        ? `linear-gradient(110deg,${r.color}dd 0%,${r.color} 60%,${r.color}aa 100%)`
        : `linear-gradient(110deg,#5a9e00 0%,#7ac000 60%,#9ed400 100%)`;
      document.getElementById('staff-hero').style.background = heroGrad;
      document.querySelectorAll('.staff-btn').forEach(b =>
        b.classList.toggle('active', b.dataset.role===role)
      );
      // Update table headers dynamically
      const thead = document.getElementById('staff-thead');
      if(thead) {
        thead.innerHTML = role==='vojaty'
          ? '<tr><th>#</th><th>Вожатый</th><th>Телефон</th><th>Отряд</th><th>Смена</th><th></th></tr>'
          : '<tr><th>#</th><th>Имя</th><th>Телефон</th><th>Смена</th><th>Примечание</th><th></th></tr>';
      }
      // Food calc section always hidden (moved to Кухня)
      const foodSection  = document.getElementById('food-calc-section');
      const tableSection = document.getElementById('staff-table-section');
      const addBtn       = document.getElementById('btn-add-staff-open');
      const heroSub      = document.getElementById('staff-hero-sub');
      if(foodSection)  foodSection.style.display  = 'none';
      if(tableSection) tableSection.style.display = '';
      if(addBtn) addBtn.style.display = role==='vojaty' ? 'none' : '';
      if(heroSub) heroSub.textContent = 'Список сотрудников';
      renderStaff();
    }

    function renderStaff() {
      const tbody = document.getElementById('staff-tbody');
      const empty = document.getElementById('staff-empty');
      const r = ROLES[currentRole];

      // Special: Вожатый — render from COUNSELORS object
      if(currentRole === 'vojaty') {
        renderVojaty(tbody, empty, r);
        return;
      }

      const list = staff.filter(s => s.role===currentRole);
      if(!list.length) { tbody.innerHTML=''; empty.classList.add('show'); return; }
      empty.classList.remove('show');
      // thead with TG + QR columns
      const thead = document.getElementById('staff-thead');
      if(thead) thead.innerHTML = '<tr><th>#</th><th>Имя</th><th>Телефон</th><th>Telegram</th><th>Смена</th><th>Примечание</th><th>QR</th><th></th></tr>';
      tbody.innerHTML = list.map((s,i) => {
        const shLabel = s.shift ? `${SHIFTS[s.shift]?.emoji||''} Смена ${s.shift}` : 'Все смены';
        const bgColor = r.color+'20';
        const tgHtml = s.tg
          ? `<a href="https://t.me/${s.tg.replace('@','')}" target="_blank" style="color:#0088cc;font-weight:700;text-decoration:none;font-size:12px">@${s.tg.replace('@','')}</a>`
          : `<button class="act-btn" style="font-size:10px;padding:3px 8px;background:#e8f4fd;color:#0088cc;opacity:1" data-add-tg="${s.id}">+ TG</button>`;
        return `<tr>
          <td class="td-num">${i+1}</td>
          <td style="font-weight:700">${s.name||'—'}</td>
          <td style="font-family:monospace;font-size:12px;color:var(--text-3)">${s.phone||'—'}</td>
          <td>${tgHtml}</td>
          <td><span style="display:inline-flex;align-items:center;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:700;background:${bgColor};color:${r.color}">${shLabel}</span></td>
          <td style="color:var(--text-3);font-size:12px">${s.note||'—'}</td>
          <td><button class="act-btn" style="opacity:1;background:#f0fdf4;color:#16a34a;font-size:12px" data-staff-qr="${s.id}">📱 QR</button></td>
          <td><div class="row-actions" style="opacity:1">
            <button class="act-btn act-edit" data-staff-edit="${s.id}">✏️</button>
            <button class="act-btn act-del" data-staff-del="${s.id}">🗑️</button>
          </div></td>
        </tr>`;
      }).join('');
      // Bind TG + QR buttons
      tbody.querySelectorAll('[data-add-tg]').forEach(btn => {
        btn.addEventListener('click', () => openTgModal(btn.dataset.addTg));
      });
      tbody.querySelectorAll('[data-staff-qr]').forEach(btn => {
        btn.addEventListener('click', () => openStaffQR(btn.dataset.staffQr));
      });
    }

    function renderVojaty(tbody, empty, r) {
      // Build flat list from COUNSELORS: all squads × all shifts
      const rows = [];
      SQUADS.forEach(sq => {
        for(let sh=1; sh<=8; sh++) {
          const pair = COUNSELORS[sq.name]?.[sh] || [];
          pair.forEach((c, idx) => {
            rows.push({ squadName: sq.name, squadColor: sq.color, shift: sh, idx, ...c });
          });
        }
      });

      if(!rows.length) { tbody.innerHTML=''; empty.classList.add('show'); return; }
      empty.classList.remove('show');

      tbody.innerHTML = rows.map((row, i) => {
        const sh = SHIFTS[row.shift];
        const genderIcon = row.gender==='М' ? '👨' : '👩';
        const genderLabel = row.gender==='М' ? 'Муж.' : 'Жен.';
        return `<tr>
          <td class="td-num">${i+1}</td>
          <td>
            <div style="display:flex;align-items:center;gap:8px">
              <span style="font-size:18px">${genderIcon}</span>
              <div>
                <div style="font-weight:700;font-size:13px">${row.name}</div>
                <div style="font-size:11px;color:var(--text-3)">${genderLabel}</div>
              </div>
            </div>
          </td>
          <td style="font-family:monospace;font-size:12px;color:var(--text-3)">${row.phone||'—'}</td>
          <td>
            <span style="display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:700;background:${row.squadColor}20;color:${row.squadColor}">
              ${row.squadName}
            </span>
          </td>
          <td>
            <span style="display:inline-flex;align-items:center;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:700;background:#7ac00018;color:#5a9e00">
              ${sh?.emoji||''} Смена ${row.shift}
            </span>
          </td>
          <td>
            <button class="act-btn act-edit" style="font-size:12px" data-voj-squad="${row.squadName}" data-voj-shift="${row.shift}" data-voj-idx="${row.idx}">✏️ Изменить</button>
          </td>
        </tr>`;
      }).join('');

      // Вожатый edit buttons — reuse rename modal
      tbody.querySelectorAll('[data-voj-squad]').forEach(btn => {
        btn.addEventListener('click', () => {
          openRenameModal(btn.dataset.vojSquad, btn.dataset.vojShift, parseInt(btn.dataset.vojIdx));
        });
      });
    }

    document.getElementById('staff-tbody').addEventListener('click', e => {
      const ed = e.target.closest('[data-staff-edit]');
      const dl = e.target.closest('[data-staff-del]');
      if(ed) openStaffModal(ed.dataset.staffEdit);
      if(dl) {
        if(confirm('Удалить сотрудника?')) {
          staff = staff.filter(s=>s.id!==dl.dataset.staffDel);
          saveStaff(); renderStaff(); toast('Удалено','error');
        }
      }
    });

    function openStaffModal(editId) {
      const r = ROLES[currentRole];
      document.getElementById('staff-modal-title').textContent =
        editId ? `Редактировать: ${r.label}` : `Добавить — ${r.label}`;
      editingStaffId = editId||null;
      if(editId) {
        const s = staff.find(x=>x.id===editId);
        if(s) {
          document.getElementById('sf-name').value  = s.name||'';
          document.getElementById('sf-phone').value = s.phone||'';
          document.getElementById('sf-shift').value = s.shift||'';
          if(document.getElementById('sf-tg')) document.getElementById('sf-tg').value = s.tg||'';
          document.getElementById('sf-note').value  = s.note||'';
        }
      } else {
        ['sf-name','sf-phone','sf-note'].forEach(id=>document.getElementById(id).value='');
        if(document.getElementById('sf-tg')) document.getElementById('sf-tg').value='';
        document.getElementById('sf-shift').value='';
      }
      document.getElementById('modal-staff').classList.add('open');
      document.getElementById('sf-name').focus();
    }

    document.getElementById('btn-add-staff-open').addEventListener('click', ()=>openStaffModal(null));
    document.getElementById('staff-modal-close').addEventListener('click',   ()=>document.getElementById('modal-staff').classList.remove('open'));
    document.getElementById('staff-modal-cancel').addEventListener('click',  ()=>document.getElementById('modal-staff').classList.remove('open'));
    document.getElementById('modal-staff').addEventListener('click', e=>{
      if(e.target===document.getElementById('modal-staff')) document.getElementById('modal-staff').classList.remove('open');
    });
    document.getElementById('staff-modal-save').addEventListener('click', ()=>{
      const name = document.getElementById('sf-name').value.trim();
      if(!name){ toast('Введите имя','error'); return; }
      const entry = {
        id: editingStaffId||genId(),
        role: currentRole,
        name, phone: document.getElementById('sf-phone').value.trim(),
        shift: document.getElementById('sf-shift').value,
        tg:   (document.getElementById('sf-tg')?.value||'').trim() || undefined,
        note:  document.getElementById('sf-note').value.trim(),
      };
      if(editingStaffId) {
        const idx = staff.findIndex(s=>s.id===editingStaffId);
        if(idx>=0) staff[idx]=entry;
      } else {
        staff.push(entry);
      }
      saveStaff(); renderStaff();
      document.getElementById('modal-staff').classList.remove('open');
      toast('Сохранено ✓','success');
    });

    // Staff sidebar buttons
    document.querySelectorAll('.staff-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        switchStaffRole(btn.dataset.role);
        switchPage('staff');
      });
    });

    // ── INIT ───────────────────────────────────
    load();
    if(!COUNSELORS||!Object.keys(COUNSELORS).length) initCounselors();
    if(!children.length) addDemoData();
    loadStaff();
      loadMenu();
      loadMenuState();
      loadStock();
    populateSquadSelects();
    document.getElementById('f-shift').value='1';
    syncRegTitle();
    initAccordions();
    renderAll();
    switchPage('dashboard');