const $ = selector => document.querySelector(selector);
const theme = $('#theme');
function applyTheme(light) {
  document.body.classList.toggle('light', light);
  theme.setAttribute('aria-label', light ? 'Activar modo oscuro' : 'Activar modo claro');
}
try { applyTheme(localStorage.getItem('assi-theme') === 'light'); } catch {}
theme.onclick = () => {
  const light = !document.body.classList.contains('light');
  applyTheme(light);
  try { localStorage.setItem('assi-theme', light ? 'light' : 'dark'); } catch {}
};

const menu = $('#menu');
function toggleMenu(open) {
  $('#nav').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#nav').classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const anchors = [...document.querySelectorAll('nav a')];
function highlight() {
  if (!$("#servicios")) {
    const section = $(".symbol") ? "#servicios" : "#empresa";
    anchors.find(a => a.hash === section).setAttribute("aria-current", "location");
    return;
  }
  const bottom = innerHeight + scrollY >= document.body.scrollHeight - 2;
  const current = bottom ? anchors.at(-1) : anchors.filter(a => $(a.hash).getBoundingClientRect().top <= 110).pop();
  for (const a of anchors) {
    if (a === current) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();

const messages = [
  'Quisiera recibir información sobre [producto, servicio o pedido]. Mi pregunta es [consulta].',
  'Necesito orientación sobre [trámite laboral]. ¿Qué pasos debo seguir y qué documentos necesito?',
  'Represento a [organización]. Nos gustaría colaborar con ASSI SURL en [propuesta]. ¿Con quién podemos conversar?'
];
const modal = $('dialog'), profile = $('select'), note = $('textarea'), feedback = $('[role=status]');
const service = $('#service');
const email = $('#email');
const recipient = email.href;
const drafts = new Map();
const intent = $('#intent');

function topic() {
  return profile.selectedIndex === 0
    ? intent.value + ' · ' + (service.value || 'General')
    : profile.value;
}

function updateActions() {
  const empty = !note.value.trim();
  feedback.textContent = '';
  $('form .action').disabled = empty;
  $('#save').disabled = empty;
  if (empty) {
    email.removeAttribute('href');
    return;
  }
  email.href = recipient + '?subject=' + encodeURIComponent('Consulta · ' + topic())
    + '&body=' + encodeURIComponent(note.value);
}

function loadMessage() {
  $('#topic').hidden = profile.selectedIndex !== 0;
  $('#reason').hidden = $('#topic').hidden;
  let message = messages[profile.selectedIndex];
  if (!$('#topic').hidden && service.value) {
    const guide = service.selectedOptions[0].dataset.guide.split('|');
    message = 'Me interesa el servicio de ' + service.value + '.\n\n' + guide.join('\n\n');
  }
  if (profile.selectedIndex === 0 && intent.selectedIndex > 0) {
    const subject = service.value || 'servicio por definir';
    message = intent.selectedIndex === 1
      ? 'Solicito una cotización para ' + subject + '.\n\nAlcance y cantidad: \nPlazo deseado: \nRequisitos: '
      : 'Necesito soporte técnico (' + subject + ').\n\nProblema observado: \nDesde cuándo ocurre: \nImpacto en el trabajo: \nPasos ya realizados: ';
  }
  note.value = drafts.get(topic()) ?? 'Buenos días, equipo de ASSI SURL.\n\n' + message + '\n\nGracias por su atención.';
  updateActions();
}
intent.onchange = profile.onchange = service.onchange = loadMessage;
note.oninput = () => {
  drafts.set(topic(), note.value);
  updateActions();
};
document.querySelectorAll('[data-open]').forEach(button => {
  button.onclick = () => {
    profile.selectedIndex = Number(button.dataset.open);
    if (button.dataset.intent) intent.value = button.dataset.intent;
    loadMessage();
    modal.showModal();
    modal.scrollTop = 0;
  };
});
$('#close').onclick = () => modal.close();
$('#save').onclick = () => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([note.value], {type:'text/plain;charset=utf-8'}));
  link.download = 'Consulta ASSI - ' + topic() + '.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
$('form').onsubmit = async event => {
  event.preventDefault();
  try {
    await navigator.clipboard.writeText(note.value);
    feedback.textContent = 'Mensaje copiado. Pégalo en tu canal de contacto.';
  } catch {
    note.focus();
    note.select();
    feedback.textContent = 'Texto seleccionado. Usa la opción Copiar de tu dispositivo.';
  }
};
