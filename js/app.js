// Русский текст лежит в index.html, здесь только кыргызский перевод
const KG = {
  title: 'Нуртилек Сайдинов, Оштогу адвокат',
  desc: 'Оштогу адвокат, адвокаттык стажы 13 жыл. Кылмыш, жарандык, үй-бүлөлүк жана административдик иштер. WhatsAppка жазыңыз.',
  role: 'Оштогу адвокат, адвокаттык стажы 13 жыл',
  areas: 'Кылмыш, жарандык, үй-бүлөлүк жана административдик иштер.',
  write: 'WhatsAppка жазуу',
  call: 'Чалуу',
  a1: 'Адвокат Нуртилек Сайдинов иш столунда',
  a2: 'Нуртилек Сайдинов',
  what: 'Кандай маселеңиз бар?',
  hint: 'Ишиңизди жана кырдаалыңызды тандаңыз. Даяр билдирүү менен WhatsApp ачылат, аны өзгөртсөңүз болот.',
  k1: 'Кылмыш иши', c11: 'Суракка чакырышты', c12: 'Жакынымды кармашты', c13: 'Иш козгошту', c14: 'Мен жабырлануучумун',
  t1: 'Паспортуңузду даярдаңыз. Чакыруу кагазы же тергөөчүдөн келген кагаздар болсо, аларды да алыңыз.',
  k2: 'Үй-бүлөлүк маселе', c21: 'Ажырашуу', c22: 'Алимент', c23: 'Балдар ким менен калат', c24: 'Мүлктү бөлүү',
  t2: 'Паспортуңузду даярдаңыз. Нике күбөлүгү жана балдардын туулгандыгы тууралуу күбөлүктөр болсо, аларды да алыңыз.',
  k3: 'Жарандык иш', c31: 'Карызды кайтарбай жатышат', c32: 'Үй же жер боюнча талаш', c33: 'Келишим боюнча талаш',
  t3: 'Паспортуңузду жана ишке тиешелүү документтерди даярдаңыз: келишим, тил кат же мүлктүн документтери.',
  k4: 'Административдик иш', c41: 'Айып пул салышты', c42: 'Протокол түзүштү', c43: 'Мамлекеттик орган менен талаш',
  t4: 'Паспортту жана протоколду же токтомду даярдаңыз. Документти качан алганыңызды эстеп коюңуз.',
  how: 'Баары кандай болот',
  s1: 'WhatsAppка жазасыз', s1p: 'Эмне болгонун жана качан болгонун жазыңыз. Документтердин сүрөтүн кошсоңуз болот.',
  s2: 'Адвокат менен жолугасыз', s2p: 'Документтерди чогуу карап, андан ары эмне кылууну чечесиз.',
  s3: 'Адвокат ишти жүргүзөт', s3p: 'Шарттар жана төлөм иш башталганга чейин макулдашылат.',
  ab: 'Сөзүңүз сыр бойдон калат', abp: 'Адвокат сиз айткандын баарын сыр сактоого милдеттүү.',
  f1: 'Адвокат', f2: 'Стаж', f2v: 'Адвокат катары 13 жыл, жалпы 15 жыл',
  f3: 'Кеңсе', f3v: 'Ош, Алымбек Датка көчөсү, 320', map: '2ГИС картасынан ачуу',
  e: 'Эмне болгонун айтып бериңиз', ep: 'Тизмеден өз кырдаалыңызды таппадыңызбы? Өз сөзүңүз менен жазыңыз.'
};

// Готовые сообщения адвокату: ключ тот же, что у ситуации в index.html
const MSG = {
  ru: {
    c11: 'Меня вызвали на допрос.', c12: 'Задержали моего близкого человека.', c13: 'Возбудили уголовное дело.', c14: 'Против меня совершили преступление.',
    c21: 'Нужна помощь с разводом.', c22: 'У меня вопрос по алиментам.', c23: 'Нужно решить, с кем останутся дети.', c24: 'Нужна помощь с разделом имущества.',
    c31: 'Мне не возвращают долг.', c32: 'У меня спор о доме или земле.', c33: 'У меня спор по договору.',
    c41: 'Мне выписали штраф.', c42: 'На меня составили протокол.', c43: 'У меня спор с госорганом.'
  },
  kg: {
    c11: 'Мени суракка чакырышты.', c12: 'Жакын адамымды кармашты.', c13: 'Кылмыш ишин козгошту.', c14: 'Мен кылмыштан жабыр тарттым.',
    c21: 'Ажырашуу боюнча жардам керек.', c22: 'Алимент боюнча суроом бар.', c23: 'Балдар ким менен каларын чечиш керек.', c24: 'Мүлктү бөлүү боюнча жардам керек.',
    c31: 'Мага карызды кайтарбай жатышат.', c32: 'Үй же жер боюнча талашым бар.', c33: 'Келишим боюнча талашым бар.',
    c41: 'Мага айып пул салышты.', c42: 'Мага протокол түзүштү.', c43: 'Мамлекеттик орган менен талашым бар.'
  }
};

const $$ = s => [...document.querySelectorAll(s)];
const wa = text => 'https://wa.me/996557110911?text=' + encodeURIComponent(text);

const descTag = document.querySelector('meta[name=description]');
const RU = { title: document.title, desc: descTag.content };
$$('[data-i]').forEach(e => RU[e.dataset.i] = e.textContent);
$$('[data-c]').forEach(e => RU[e.dataset.c] = e.textContent);
$$('[data-alt]').forEach(e => RU[e.dataset.alt] = e.alt);
$$('[data-aria]').forEach(e => RU[e.dataset.aria] = e.getAttribute('aria-label'));

$$('[data-c]').forEach(a => {
  a.target = '_blank';
  a.rel = 'noopener';
  a.innerHTML = '<span></span><svg aria-hidden="true"><use href="#wa"/></svg>';
});

function setLang(l) {
  const ru = l === 'ru', T = ru ? RU : KG;
  document.documentElement.lang = ru ? 'ru' : 'ky';
  document.title = T.title;
  descTag.content = T.desc;
  $$('[data-i]').forEach(e => e.textContent = T[e.dataset.i]);
  $$('[data-alt]').forEach(e => e.alt = T[e.dataset.alt]);
  $$('[data-aria]').forEach(e => e.setAttribute('aria-label', T[e.dataset.aria]));
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  $$('[data-c]').forEach(a => {
    const c = a.dataset.c;
    a.firstChild.textContent = T[c];
    a.href = wa(ru
      ? `Здравствуйте, Нуртилек. ${MSG.ru[c]} Когда можно поговорить?`
      : `Саламатсызбы, Нуртилек. ${MSG.kg[c]} Качан сүйлөшсөк болот?`);
  });
  $$('[data-wa]').forEach(a => a.href = wa(ru
    ? 'Здравствуйте, Нуртилек. Нужна консультация. '
    : 'Саламатсызбы, Нуртилек. Мага консультация керек эле. '));
}

$$('.lang button').forEach(b => b.onclick = () => {
  setLang(b.dataset.l);
  // язык остаётся в адресе: такой ссылкой можно поделиться
  const u = new URL(location.href);
  b.dataset.l === 'kg' ? u.searchParams.set('lang', 'kg') : u.searchParams.delete('lang');
  history.replaceState(null, '', u);
});
setLang(/^(kg|ky)$/i.test(new URLSearchParams(location.search).get('lang')) ? 'kg' : 'ru');

// На телефоне корешок книги становится кнопкой, на широком экране все книги открыты
const cases = document.querySelector('.cases'), phone = matchMedia('(max-width:699.98px)');
function stack() {
  cases.classList.toggle('stack', phone.matches);
  $$('.book').forEach(book => {
    const h = book.querySelector('h3'), name = h.querySelector('span');
    book.classList.remove('open');
    if (!phone.matches) return h.replaceChildren(name);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'spine';
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', book.querySelector('.fold').id);
    b.append(name, document.createElement('i'));
    b.onclick = () => b.setAttribute('aria-expanded', book.classList.toggle('open'));
    h.replaceChildren(b);
  });
}
stack();
phone.addEventListener('change', stack);

// Книги ложатся одна за другой, когда до них долистали
new IntersectionObserver((es, o) => {
  if (es[0].isIntersecting) { cases.classList.add('lay'); o.disconnect(); }
}).observe(cases);

// Нижняя кнопка на телефоне видна, только когда на экране нет других кнопок связи
const bar = document.querySelector('#bar'), seen = new Set();
const io = new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
  const on = seen.size === 0;
  bar.classList.toggle('on', on);
  bar.inert = !on;
});
$$('#acts, #last .acts').forEach(e => io.observe(e));
