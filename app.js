/**
 * S.S.A. - Sistema de Seguimiento AcadÃ©mico (Demo UI)
 * Interacciones: navegaciÃ³n, modales, horario, boleta y notas.
 */

// -----------------------------
// Datos de ejemplo
// -----------------------------
const MATERIAS = [
  {
    sigla: 'MAT100',
    nombre: 'ALGEBRA',
    paralelo: 'A',
    nota: 18,
    notaMax: 100,
    nota2t: '0/51',
    estado: 'En curso',
    docente: 'M.Sc. LUIS FERNANDO POCOREY CHOQUE',
    auxiliar: 'Sin auxiliar asignado',
    tipo: 'mat'
  },
  {
    sigla: 'MAT101',
    nombre: 'CALCULO I',
    paralelo: 'C',
    nota: 18,
    notaMax: 100,
    nota2t: '0/51',
    estado: 'En curso',
    docente: 'Lic. MARIA ELENA QUISPE MAMANI',
    auxiliar: 'Aux. CARLOS MAMANI',
    tipo: 'mat'
  },
  {
    sigla: 'ART100',
    nombre: 'DIBUJO TECNICO I',
    paralelo: 'D',
    nota: 18,
    notaMax: 100,
    nota2t: '0/51',
    estado: 'En curso',
    docente: 'Ing. RICARDO VARGAS LOZA',
    auxiliar: 'Sin auxiliar asignado',
    tipo: 'otr'
  },
  {
    sigla: 'FIS313',
    nombre: 'FISICA I',
    paralelo: 'A',
    nota: 18,
    notaMax: 100,
    nota2t: '0/51',
    estado: 'En curso',
    docente: 'Ph.D. JORGE ALBERTO FLORES RIOS',
    auxiliar: 'Aux. PABLO ROJAS',
    tipo: 'fis'
  },
  {
    sigla: 'LFIS313',
    nombre: 'LABORATORIO DE FISICA I',
    paralelo: 'B',
    nota: 18,
    notaMax: 100,
    nota2t: '0/51',
    estado: 'En curso',
    docente: 'Ing. PATRICIA MENDOZA CALLISAYA',
    auxiliar: 'Sin auxiliar asignado',
    tipo: 'fis'
  },
  {
    sigla: 'QMC100',
    nombre: 'QUIMICA GENERAL',
    paralelo: 'A',
    nota: 18,
    notaMax: 100,
    nota2t: '0/51',
    estado: 'En curso',
    docente: 'M.Sc. ANA LUCIA CONDORI APAZA',
    auxiliar: 'Aux. MARIELA TORREZ',
    tipo: 'qmc'
  },
  {
    sigla: 'ITA314',
    nombre: 'SISTEMAS DEL AUTOMOTOR',
    paralelo: 'A',
    nota: 18,
    notaMax: 100,
    nota2t: '0/51',
    estado: 'En curso',
    docente: 'Ing. FERNANDO GUTIERREZ SALAS',
    auxiliar: 'Sin auxiliar asignado',
    tipo: 'otr'
  }
];

// Horario (referencial)
const HORARIO = [
  { hora: '07:00 - 08:30', lunes: { s: 'MAT100', n: 'ALGEBRA', r: 'Aula 201', t: 'mat' }, martes: null, miercoles: { s: 'MAT100', n: 'ALGEBRA', r: 'Aula 201', t: 'mat' }, jueves: null, viernes: { s: 'MAT100', n: 'ALGEBRA', r: 'Aula 201', t: 'mat' }, sabado: null },
  { hora: '08:30 - 10:00', lunes: { s: 'MAT101', n: 'CALCULO I', r: 'Aula 305', t: 'mat' }, martes: { s: 'QMC100', n: 'QUIMICA GENERAL', r: 'Lab. Q-2', t: 'qmc' }, miercoles: { s: 'MAT101', n: 'CALCULO I', r: 'Aula 305', t: 'mat' }, jueves: { s: 'QMC100', n: 'QUIMICA GENERAL', r: 'Lab. Q-2', t: 'qmc' }, viernes: { s: 'MAT101', n: 'CALCULO I', r: 'Aula 305', t: 'mat' }, sabado: null },
  { hora: '10:00 - 11:30', lunes: { s: 'FIS313', n: 'FISICA I', r: 'Aula 110', t: 'fis' }, martes: { s: 'FIS313', n: 'FISICA I', r: 'Aula 110', t: 'fis' }, miercoles: null, jueves: { s: 'FIS313', n: 'FISICA I', r: 'Aula 110', t: 'fis' }, viernes: null, sabado: null },
  { hora: '11:30 - 13:00', lunes: null, martes: { s: 'ART100', n: 'DIBUJO TECNICO I', r: 'Sala D-1', t: 'otr' }, miercoles: null, jueves: { s: 'ART100', n: 'DIBUJO TECNICO I', r: 'Sala D-1', t: 'otr' }, viernes: null, sabado: null },
  { hora: '14:00 - 15:30', lunes: { s: 'LFIS313', n: 'LAB. FISICA I', r: 'Lab. F-1', t: 'fis' }, martes: null, miercoles: { s: 'ITA314', n: 'SIST. AUTOMOTOR', r: 'Taller 2', t: 'otr' }, jueves: null, viernes: { s: 'ITA314', n: 'SIST. AUTOMOTOR', r: 'Taller 2', t: 'otr' }, sabado: null },
  { hora: '15:30 - 17:00', lunes: { s: 'LFIS313', n: 'LAB. FISICA I', r: 'Lab. F-1', t: 'fis' }, martes: null, miercoles: null, jueves: null, viernes: null, sabado: null }
];

// -----------------------------
// Utilidades
// -----------------------------
function $(id) { return document.getElementById(id); }

function showPage(pageName) {
  const pages = ['inicio', 'inscripciones', 'detalle', 'seguimiento'];
  pages.forEach(p => {
    const el = $('page-' + p);
    if (el) el.style.display = (p === pageName) ? 'block' : 'none';
  });

  // nav active
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    const target = link.getAttribute('data-page');
    // "inicio" is used by several nav items, but we only highlight based on actual page
    if (pageName === 'detalle') {
      link.classList.toggle('active', target === 'inscripciones');
    } else {
      link.classList.toggle('active', target === pageName);
    }
  });

  // breadcrumb
  const bc = $('breadcrumbCurrent');
  const labels = {
    inicio: 'Inicio',
    inscripciones: 'Inscripciones',
    detalle: 'Realizar InscripciÃ³n',
    seguimiento: 'Seguimiento'
  };
  if (bc) bc.textContent = labels[pageName] || 'Inicio';

  // close mobile nav
  $('navLinks').classList.remove('open');
  $('navToggle').setAttribute('aria-expanded', 'false');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openModal(id) {
  const overlay = $(id);
  if (!overlay) return;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const overlay = $(id);
  if (!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  // only unlock scroll if no other modals open
  if (!document.querySelector('.modal-overlay.open')) {
    document.body.style.overflow = '';
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay.open').forEach(m => {
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
  });
  document.body.style.overflow = '';
}

function pillForEstado(estado) {
  const e = (estado || '').toLowerCase();
  if (e.includes('aprob')) return 'pill-green';
  if (e.includes('curso')) return 'pill-amber';
  if (e.includes('reprob')) return 'pill-red';
  return 'pill-gray';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// -----------------------------
// Render: materias
// -----------------------------
function renderMaterias() {
  const tbody = $('tbodyMaterias');
  const tbodySeg = $('tbodySeguimiento');
  if (!tbody || !tbodySeg) return;

  const rowsDetalle = MATERIAS.map(m => {
    return `
      <tr>
        <td><span class="mono">${escapeHtml(m.sigla)}</span></td>
        <td>${escapeHtml(m.nombre)}</td>
        <td class="col-par">${escapeHtml(m.paralelo)}</td>
        <td class="col-actions">
          <button class="btn btn-outline btn-sm btn-ver-nota" data-sigla="${escapeHtml(m.sigla)}">Ver nota</button>
        </td>
      </tr>
    `;
  }).join('');

  const rowsSeg = MATERIAS.map(m => {
    const estadoClass = pillForEstado(m.estado);
    return `
      <tr>
        <td><span class="mono">${escapeHtml(m.sigla)}</span></td>
        <td>${escapeHtml(m.nombre)}</td>
        <td class="col-par">${escapeHtml(m.paralelo)}</td>
        <td class="col-nota"><strong>${m.nota}</strong></td>
        <td class="col-estado"><span class="pill ${estadoClass}">${escapeHtml(m.estado)}</span></td>
        <td class="col-actions">
          <button class="btn btn-outline btn-sm btn-ver-nota" data-sigla="${escapeHtml(m.sigla)}">Ver nota</button>
        </td>
      </tr>
    `;
  }).join('');

  tbody.innerHTML = rowsDetalle;
  tbodySeg.innerHTML = rowsSeg;
}

function renderParalelos() {
  const tbody = $('tbodyParalelos');
  if (!tbody) return;
  tbody.innerHTML = MATERIAS.map(m => `
    <tr>
      <td><span class="mono">${escapeHtml(m.sigla)}</span></td>
      <td>${escapeHtml(m.nombre)}</td>
      <td class="col-par"><strong>${escapeHtml(m.paralelo)}</strong></td>
    </tr>
  `).join('');
}

// -----------------------------
// Render: horario
// -----------------------------
function renderHorario() {
  const body = $('horarioBody');
  if (!body) return;
  const days = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];

  body.innerHTML = HORARIO.map(row => {
    const cells = days.map(day => {
      const slot = row[day];
      if (!slot) return '<td class="slot-cell empty"></td>';
      const cls = 'class-' + (slot.t || 'mat');
      return `
        <td class="slot-cell">
          <div class="class-block ${cls}">
            <span class="class-sigla">${escapeHtml(slot.s)}</span>
            <span class="class-name">${escapeHtml(slot.n)}</span>
            <span class="class-room">${escapeHtml(slot.r)}</span>
          </div>
        </td>
      `;
    }).join('');
    return `
      <tr>
        <td class="hora-cell">${escapeHtml(row.hora)}</td>
        ${cells}
      </tr>
    `;
  }).join('');
}

// -----------------------------
// Render: boleta
// -----------------------------
function renderBoleta() {
  const tbody = $('boletaTbody');
  const fecha = $('boletaFecha');
  if (tbody) {
    tbody.innerHTML = MATERIAS.map((m, i) => `
      <tr>
        <td class="num">${i + 1}</td>
        <td><span class="mono">${escapeHtml(m.sigla)}</span></td>
        <td>${escapeHtml(m.nombre)}</td>
        <td class="par">${escapeHtml(m.paralelo)}</td>
      </tr>
    `).join('');
  }
  if (fecha) {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    fecha.textContent = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  }
}

// -----------------------------
// Modal: nota
// -----------------------------
function openNotaModal(sigla) {
  const materia = MATERIAS.find(m => m.sigla === sigla) || MATERIAS[0];
  $('modalNotaTitle').textContent = materia.nombre;
  $('notaPonderada').textContent = `${materia.nota}/${materia.notaMax}`;
  $('nota2t').textContent = materia.nota2t;
  $('notaDocente').textContent = materia.docente;
  $('notaAux').textContent = materia.auxiliar || 'Sin auxiliar asignado';
  openModal('modalNota');
}

// -----------------------------
// Modal: info genérico
// -----------------------------
function openInfoModal({ kicker = 'Aviso', title = 'Información', message = '', tone = 'info' }) {
  $('modalInfoKicker').textContent = kicker;
  $('modalInfoTitle').textContent = title;
  $('modalInfoMessage').textContent = message;

  const icon = $('modalInfoIcon');
  icon.className = 'info-modal-icon' + (tone && tone !== 'info' ? ' ' + tone : '');

  const icons = {
    info: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/></svg>',
    warn: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l9 16H3l9-16z"/><path d="M12 9v4M12 16h.01"/></svg>',
    danger: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',
    success: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>'
  };
  icon.innerHTML = icons[tone] || icons.info;

  openModal('modalInfo');
}


// -----------------------------
// Impresión (solo el modal activo)
// -----------------------------
function printModal(modalId) {
  const modal = $(modalId);
  if (!modal) return;

  // Añadir clase para impresión
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('print-target'));
  modal.classList.add('print-target');

  // Para imprimir solo el contenido del modal, usamos un enfoque simple:
  // abrimos una ventana con el contenido
  const content = modal.querySelector('.modal-body');
  if (!content) {
    window.print();
    return;
  }

  const title = modal.querySelector('.modal-title')?.textContent || 'Documento';
  const printWindow = window.open('', '_blank', 'width=1000,height=800');
  if (!printWindow) {
    // Fallback
    window.print();
    return;
  }

  const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))
    .map(n => n.outerHTML)
    .join('\n');

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>${escapeHtml(title)}</title>
      ${styles}
      <style>
        body { background: #fff; padding: 24px; font-family: 'Source Sans 3', Arial, sans-serif; }
        .print-header { margin-bottom: 20px; padding-bottom: 14px; border-bottom: 2px solid #1a4b8c; }
        .print-header h1 { font-size: 22px; color: #153d75; margin: 0 0 4px; }
        .print-header p { margin: 0; color: #5f6f82; font-size: 13px; }
        .modal-body { padding: 0 !important; }
        .no-print { display: none !important; }
        @media print { body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="print-header">
        <h1>S.S.A. - Sistema de Seguimiento Académico</h1>
        <p>${escapeHtml(title)} · DANILO LEONEL LUNA TARQUI (79860-2026)</p>
      </div>
      <div class="modal-body">${content.innerHTML}</div>
      <script>
        window.onload = function() { window.print(); setTimeout(function(){ window.close(); }, 300); };
      <\/script>
    </body>
    </html>
  `);
  printWindow.document.close();
}

// -----------------------------
// Eventos
// -----------------------------
function bindEvents() {
  // Marca / home
  $('brandHome').addEventListener('click', () => showPage('inicio'));
  $('brandHome').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showPage('inicio'); }
  });

  // Nav links
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      // Los items "Mis Documentos", "Administración", "Personal" apuntan a inicio en esta demo
      const label = link.textContent.trim();
      if (page === 'inicio' && label !== 'Mis Documentos') {
        showPage('inicio');
        openInfoModal({
          kicker: 'Sección informativa',
          title: label,
          message: `La sección "${label}" forma parte del menú institucional del S.S.A. En esta reconstrucción de demostración se incluyeron las vistas principales de Inscripciones y Seguimiento, que son las mostradas en las capturas del proyecto.`,
          tone: 'info'
        });
        // Mantener activo el que corresponde visualmente? mejor marcar Inicio
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        // dejamos sin active especial o marcamos el primero; pero mejor solo mostrar inicio
        return;
      }
      showPage(page);
    });
  });

  // Toggle menú móvil
  $('navToggle').addEventListener('click', () => {
    const list = $('navLinks');
    const isOpen = list.classList.toggle('open');
    $('navToggle').setAttribute('aria-expanded', String(isOpen));
  });

  // User dropdown
  const userBtn = $('userMenuBtn');
  const userDrop = $('userDropdown');
  userBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = userDrop.classList.toggle('open');
    userBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (!userDrop.contains(e.target) && e.target !== userBtn) {
      userDrop.classList.remove('open');
      userBtn.setAttribute('aria-expanded', 'false');
    }
  });

  $('btnPerfil').addEventListener('click', () => {
    userDrop.classList.remove('open');
    openInfoModal({
      kicker: 'Perfil',
      title: 'Datos del estudiante',
      message: 'Nombre: DANILO LEONEL LUNA TARQUI\nMatrícula: 79860-2026\nGestión activa: 2026 / SEGUNDO\nEstado: Regular',
      tone: 'info'
    });
  });

  $('btnCerrarSesion').addEventListener('click', () => {
    userDrop.classList.remove('open');
    openInfoModal({
      kicker: 'Sesión',
      title: 'Cerrar sesión',
      message: 'Esta es una reconstrucción demostrativa del sistema. En el sistema real, aquí se cerraría la sesión del usuario.',
      tone: 'warn'
    });
  });

  // Quick cards
  document.querySelectorAll('.quick-card[data-goto]').forEach(card => {
    card.addEventListener('click', () => {
      const target = card.getAttribute('data-goto');
      showPage(target);
    });
  });
  $('cardHorarios').addEventListener('click', () => {
    renderHorario();
    openModal('modalHorario');
  });

  // Inscripciones: ingresar / horarios
  $('tablaInscripciones').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (btn) {
      const action = btn.getAttribute('data-action');
      if (action === 'ingresar') {
        showPage('detalle');
        return;
      }
      if (action === 'horarios') {
        renderHorario();
        openModal('modalHorario');
        return;
      }
    }
    // Click en la fila
    const row = e.target.closest('tr.table-row-clickable');
    if (row) showPage('detalle');
  });

  // Volver
  $('btnVolverInscripciones').addEventListener('click', () => showPage('inscripciones'));

  // Botones detalle
  $('btnVerHorarioDetalle').addEventListener('click', () => { renderHorario(); openModal('modalHorario'); });
  $('btnGenerarBoleta').addEventListener('click', () => { renderBoleta(); openModal('modalBoleta'); });
  $('btnVerParalelos').addEventListener('click', () => { renderParalelos(); openModal('modalParalelos'); });

  // Delegación: ver nota (detalle y seguimiento)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-ver-nota');
    if (btn) {
      const sigla = btn.getAttribute('data-sigla');
      openNotaModal(sigla);
    }
  });

  // Cierres de modales
  $('modalNotaClose').addEventListener('click', () => closeModal('modalNota'));
  $('modalNotaCerrarBtn').addEventListener('click', () => closeModal('modalNota'));

  $('modalHorarioClose').addEventListener('click', () => closeModal('modalHorario'));
  $('modalHorarioCerrarBtn').addEventListener('click', () => closeModal('modalHorario'));

  $('modalBoletaClose').addEventListener('click', () => closeModal('modalBoleta'));
  $('modalBoletaCerrarBtn').addEventListener('click', () => closeModal('modalBoleta'));

  $('modalInfoClose').addEventListener('click', () => closeModal('modalInfo'));
  $('modalInfoOk').addEventListener('click', () => closeModal('modalInfo'));

  $('modalParalelosClose').addEventListener('click', () => closeModal('modalParalelos'));
  $('modalParalelosCerrarBtn').addEventListener('click', () => closeModal('modalParalelos'));

  // Cerrar al hacer click fuera (overlay)
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay.id);
      }
    });
  });

  // ESC cierra modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // cerrar el último modal abierto
      const open = Array.from(document.querySelectorAll('.modal-overlay.open'));
      const last = open[open.length - 1];
      if (last) closeModal(last.id);
      // también cerrar dropdown
      $('userDropdown').classList.remove('open');
      $('userMenuBtn').setAttribute('aria-expanded', 'false');
    }
  });

  // Imprimir
  $('btnImprimirHorario').addEventListener('click', () => printModal('modalHorario'));
  $('btnImprimirBoleta').addEventListener('click', () => printModal('modalBoleta'));
}

// -----------------------------
// Fecha cabecera
// -----------------------------
function setCurrentDate() {
  const el = $('currentDate');
  if (!el) return;
  const d = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  // Capitalizar primera letra
  let str = d.toLocaleDateString('es-BO', opts);
  str = str.charAt(0).toUpperCase() + str.slice(1);
  el.textContent = str;
}

// -----------------------------
// Init
// -----------------------------
document.addEventListener('DOMContentLoaded', () => {
  setCurrentDate();
  renderMaterias();
  renderHorario();
  renderBoleta();
  renderParalelos();
  bindEvents();

  // Mostrar la página de inscripciones por defecto (como en la captura 2) 
  // pero también tiene sentido mostrar inicio. La captura 1 muestra bienvenida.
  // Dejamos inicio como primera vista, accesible.
  showPage('inscripciones');
});

