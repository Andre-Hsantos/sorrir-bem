// Sorrir Bem: as interações da página.

const WA = 'https://wa.me/5527999916453?text=';
const OLA = 'Olá, Sorrir Bem!';
const PERGUNTA = 'Quais dias e horários vocês têm disponíveis?';

/* ------------------------------------------------------------ mensagens prontas de cada botão do WhatsApp
   Para mudar o texto de um botão, edite a mensagem aqui (a chave é o data-wa do link no HTML). */
const MENSAGENS = {
  geral: `${OLA} Vim pelo site e gostaria de falar com a clínica.`,
  duvida: `${OLA} Vim pelo site e tenho uma dúvida: `,
  limpeza: `${OLA} Vim pelo site e gostaria de agendar uma *limpeza*. ${PERGUNTA}`,
  restauracao: `${OLA} Vim pelo site e gostaria de agendar uma *restauração*. ${PERGUNTA}`,
  canal: `${OLA} Vim pelo site e gostaria de agendar um *tratamento de canal*. ${PERGUNTA}`,
  implante: `${OLA} Vim pelo site e gostaria de agendar uma *avaliação para implante dentário*. ${PERGUNTA}`,
};
document.querySelectorAll('[data-wa]').forEach((a) => {
  const m = MENSAGENS[a.dataset.wa];
  if (m) a.href = WA + encodeURIComponent(m);
});

/* ------------------------------------------------------------ nav: sombra ao rolar, menu no celular, seção atual */
const nav = document.querySelector('[data-nav]');
const toggle = nav.querySelector('.nav__toggle');
const setOpen = (open) => {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
};
toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
nav.querySelectorAll('.nav__links a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); } });
addEventListener('scroll', () => nav.classList.toggle('is-scrolled', scrollY > 50), { passive: true });

const links = new Map([...nav.querySelectorAll('.nav__links a')].map((a) => [a.getAttribute('href').slice(1), a]));
const spy = new IntersectionObserver((es) => es.forEach((e) => {
  const a = links.get(e.target.id);
  if (!a || !e.isIntersecting) return;
  links.forEach((l) => l.removeAttribute('aria-current'));
  a.setAttribute('aria-current', 'true');
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

/* ------------------------------------------------------------ barra de agendamento: monta a mensagem e abre o WhatsApp */
const form = document.querySelector('[data-booking]');
if (form) {
  const nome = form.querySelector('#b-nome');
  const err = form.querySelector('#b-nome-err');
  nome.addEventListener('input', () => { if (nome.value.trim()) { nome.removeAttribute('aria-invalid'); err.hidden = true; } });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = nome.value.trim();
    if (!n) { nome.setAttribute('aria-invalid', 'true'); err.hidden = false; nome.focus(); return; }
    const dia = form.dia.value.toLowerCase();
    const msg = [
      `${OLA} Vim pelo site e gostaria de agendar uma consulta.`,
      '',
      `*Nome:* ${n}`,
      `*Tratamento:* ${form.tratamento.value}`,
      `*Plano:* ${form.plano.value}`,
      `*Melhor dia:* ${dia}${dia.endsWith('a') ? '-feira' : ''}`,
      `*Período:* ${form.periodo.value.toLowerCase()}`,
      '',
      'Fico no aguardo da confirmação do horário. Obrigado(a)!',
    ].join('\n');
    window.open(WA + encodeURIComponent(msg), '_blank', 'noopener');
  });
}

/* ------------------------------------------------------------ horário ao vivo, no fuso de Vila Velha */
const HORAS = { 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 17] };
const NOMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const agora = () => {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'America/Sao_Paulo' })
      .formatToParts(new Date()).map((x) => [x.type, x.value]));
    const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
    const min = (+p.hour % 24) * 60 + +p.minute;
    const h = HORAS[dia];
    let txt = '', open = false;
    if (h && min >= h[0] * 60 && min < h[1] * 60) { txt = `Aberto agora, até ${h[1]}h`; open = true; }
    else for (let k = 0; k < 8; k++) {
      const d = (dia + k) % 7, hh = HORAS[d];
      if (!hh || (k === 0 && min >= hh[0] * 60)) continue;
      txt = `Fechado agora · abre ${k === 0 ? 'hoje' : k === 1 ? 'amanhã' : NOMES[d]} às ${hh[0]}h`; break;
    }
    document.querySelectorAll('[data-agora]').forEach((el) => { el.textContent = txt; el.classList.toggle('is-open', open); });
    document.querySelectorAll('[data-hours] > div').forEach((row) => row.classList.toggle('is-today', row.dataset.days.split(',').includes(String(dia))));
  } catch (e) { /* a tabela de horários continua valendo */ }
};
agora();
setInterval(agora, 60_000);

/* ------------------------------------------------------------ carrossel de avaliações */
const track = document.querySelector('[data-reviews]');
if (track) {
  const cards = [...track.children];
  const count = document.querySelector('[data-rev-count]');
  const [prev, next] = document.querySelectorAll('[data-rev]');
  const step = () => (cards[1].offsetLeft - cards[0].offsetLeft) || cards[0].offsetWidth;
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    const i = Math.min(cards.length - 1, Math.round(track.scrollLeft / step()));
    count.textContent = `${i + 1} de ${cards.length}`;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  };
  const go = (d) => track.scrollBy({ left: d * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  addEventListener('resize', update);
  update();
}

/* ------------------------------------------------------------ copiar o endereço */
const copy = document.querySelector('[data-copy]');
const msg = document.querySelector('[data-copy-msg]');
copy?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copy.dataset.copy); msg.textContent = 'Endereço copiado. Cole no seu app de mapas.'; }
  catch (e) { msg.textContent = 'Não deu para copiar. Selecione o endereço e copie.'; }
  clearTimeout(copy._t); copy._t = setTimeout(() => { msg.textContent = ''; }, 4000);
});

/* ------------------------------------------------------------ aparecer ao rolar */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const alvos = '.hero__text > *, .hero__media, .booking-wrap .wrap > *, .head, .about > *, .services > *, .plans, .gallery__item, .facts, .reviews, .car-ctrl, .faq__intro, .qa, .contact > *, .cta__in, .footer__grid';
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll(alvos).forEach((el) => {
    const irmaos = [...el.parentElement.children].filter((x) => x.matches(alvos));
    el.style.setProperty('--d', `${Math.min(irmaos.indexOf(el), 5) * 0.09}s`);
    el.setAttribute('data-reveal', '');
    io.observe(el);
  });
}
