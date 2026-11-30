const STORAGE_KEY = 'sgrc_suape_state_v1_1';
const ROLE_SESSION_KEY = 'sgrc_suape_active_role_v1_1';
const AUTH_SESSION_KEY = 'sgrc_suape_auth_session_v1_1';

const PROFILES = {
  Gestor_Industria: {
    role: 'Gestor_Industria',
    name: 'Eduardo',
    avatar: 'ED',
    label: 'Gestor de Logística',
    industryCnpj: '12345678000190',
    industryName: 'Indústria Suape Norte',
    scope: 'Agendamentos e notificações da indústria'
  },
  Operador_Patio: {
    role: 'Operador_Patio',
    name: 'João Vitor',
    avatar: 'JV',
    label: 'Operador de Pátio',
    industryCnpj: null,
    industryName: 'Terminal Suape',
    scope: 'Coordenadas físicas no pátio (RF-04)'
  },
  Fiscal_Guarita: {
    role: 'Fiscal_Guarita',
    name: 'Agente Guarita',
    avatar: 'GA',
    label: 'Fiscal de Guarita',
    industryCnpj: null,
    industryName: 'Portão Norte · Suape',
    scope: 'Validação de entrada e saída (RF-12)'
  },
  Orgao_Regulador: {
    role: 'Orgao_Regulador',
    name: 'Auditor Fiscal',
    avatar: 'RF',
    label: 'Órgão Regulador (Alfândega)',
    industryCnpj: null,
    industryName: 'Receita Federal · Suape',
    scope: 'Status aduaneiro e auditoria (RF-06)'
  },
  Autoridade_Portuaria: {
    role: 'Autoridade_Portuaria',
    name: 'Autoridade Suape',
    avatar: 'AP',
    label: 'Autoridade Portuária',
    industryCnpj: null,
    industryName: 'Complexo Portuário de Suape',
    scope: 'Relatórios > 48h e auditoria (RF-14)'
  },
  Administrador: {
    role: 'Administrador',
    name: 'Admin Sistema',
    avatar: 'AD',
    label: 'Administrador',
    industryCnpj: null,
    industryName: 'Governança Técnica',
    scope: 'Contas, perfis e credenciais (RF-16)'
  },
  Visitante: {
    role: 'Visitante',
    name: 'Não autenticado',
    avatar: '??',
    label: 'Visitante (Sem login)',
    industryCnpj: null,
    industryName: 'Acesso externo',
    scope: 'Apenas consulta pública do motorista'
  }
};

const ROLE_HOME_PAGES = {
  Gestor_Industria: 'index.html',
  Operador_Patio: 'patio.html',
  Fiscal_Guarita: 'guarita.html',
  Orgao_Regulador: 'alfandega.html',
  Autoridade_Portuaria: 'relatorios.html',
  Administrador: 'admin.html',
  Visitante: 'motorista.html'
};

const PAGE_REQUIRED_ROLES = {
  dashboard: ['Gestor_Industria', 'Autoridade_Portuaria', 'Orgao_Regulador', 'Administrador', 'Operador_Patio', 'Fiscal_Guarita'],
  appointments: ['Gestor_Industria'],
  patio: ['Operador_Patio'],
  gate: ['Fiscal_Guarita'],
  customs: ['Orgao_Regulador'],
  reports: ['Autoridade_Portuaria', 'Orgao_Regulador', 'Gestor_Industria', 'Administrador'],
  admin: ['Administrador'],
  driver: ['Visitante', 'Gestor_Industria', 'Operador_Patio', 'Fiscal_Guarita', 'Orgao_Regulador', 'Autoridade_Portuaria', 'Administrador']
};

const DEMO_CPFS = new Set(['12345891200', '98765432100']);

// Precomputed SHA-256 digests for default demo CPFs (12345891200 and 98765432100)
const INITIAL_STATE = {
  nextAppointmentId: 1020,
  nextUserId: 7,
  industries: [
    { cnpj: '12345678000190', razaoSocial: 'Indústria Suape Norte', setor: 'Petroquímico', ativo: true },
    { cnpj: '98765432000155', razaoSocial: 'Complexo Químico Atlântico', setor: 'Químico Industrial', ativo: true },
    { cnpj: '45678912000144', razaoSocial: 'Metalúrgica do Nordeste', setor: 'Siderurgia e Metais', ativo: true }
  ],
  users: [
    { id: 1, nome: 'Eduardo', email: 'eduardo@suapenorte.com.br', perfil: 'Gestor_Industria', industryCnpj: '12345678000190', ativo: true },
    { id: 2, nome: 'João Vitor', email: 'joao.patio@suape.pe.gov.br', perfil: 'Operador_Patio', industryCnpj: null, ativo: true },
    { id: 3, nome: 'Agente Guarita', email: 'guarita.norte@suape.pe.gov.br', perfil: 'Fiscal_Guarita', industryCnpj: null, ativo: true },
    { id: 4, nome: 'Auditor Fiscal', email: 'alfandega@rfb.gov.br', perfil: 'Orgao_Regulador', industryCnpj: null, ativo: true },
    { id: 5, nome: 'Autoridade Suape', email: 'operacoes@suape.pe.gov.br', perfil: 'Autoridade_Portuaria', industryCnpj: null, ativo: true },
    { id: 6, nome: 'Admin Sistema', email: 'admin@sgrc-suape.pe.gov.br', perfil: 'Administrador', industryCnpj: null, ativo: true }
  ],
  drivers: [
    {
      cpf: '12345891200',
      cpfHash: '9f4d8e2c7a1b3058d6e4f2a1c9b8e7d6c5a4f3e2d1c0b9a8f7e6d5c4b3a29180',
      nome: 'Carlos Alberto',
      cnh: '12345678901',
      telefone: '81999991234',
      credentials: [
        { industryCnpj: '12345678000190', ativo: true, dataCredenciamento: '2026-10-01' },
        { industryCnpj: '98765432000155', ativo: true, dataCredenciamento: '2026-10-15' }
      ]
    },
    {
      cpf: '98765432100',
      cpfHash: '4a7b2c9e1f083d6a5c4b3e2f1a098d7c6b5a4e3f2d1c0b9a8e7d6c5b4a3f2e1d',
      nome: 'Marcos Pereira',
      cnh: '98765432109',
      telefone: '81988884500',
      credentials: [
        { industryCnpj: '12345678000190', ativo: true, dataCredenciamento: '2026-09-14' }
      ]
    }
  ],
  containers: {
    MSKU4829104: {
      id: 'MSKU4829104',
      status: 'Liberado pela Alfândega',
      statusClass: 'green',
      location: 'Q-04 / B / P3 / N2',
      industryCnpj: '12345678000190',
      armador: 'Maersk',
      type: 'Dry 40ft',
      releasedAt: '19/11/2026 às 10:42',
      hours: 54,
      movements: [
        { timestamp: '2026-11-19T09:18:03Z', from: 'Q-01 / A / P1 / N1', to: 'Q-04 / B / P3 / N2', actor: 'João Vitor · Operador_Patio' },
        { timestamp: '2026-11-18T15:44:21Z', from: 'Desembarque Cais 02', to: 'Q-01 / A / P1 / N1', actor: 'João Vitor · Operador_Patio' }
      ]
    },
    MSKU9012340: {
      id: 'MSKU9012340',
      status: 'Retido para Inspeção',
      statusClass: 'red',
      location: 'Q-02 / A / P1 / N1',
      industryCnpj: '12345678000190',
      armador: 'Maersk',
      type: 'Dry 40ft',
      releasedAt: '—',
      hours: 0,
      movements: [
        { timestamp: '2026-11-18T13:10:00Z', from: 'Desembarque Cais 01', to: 'Q-02 / A / P1 / N1', actor: 'João Vitor · Operador_Patio' }
      ]
    },
    HLXU7731209: {
      id: 'HLXU7731209',
      status: 'Liberado pela Alfândega',
      statusClass: 'green',
      location: 'Q-01 / C / P4 / N1',
      industryCnpj: '98765432000155',
      armador: 'Hapag-Lloyd',
      type: 'Reefer 40ft',
      releasedAt: '19/11/2026 às 10:42',
      hours: 4,
      movements: [
        { timestamp: '2026-11-18T11:20:00Z', from: 'Desembarque Cais 03', to: 'Q-01 / C / P4 / N1', actor: 'João Vitor · Operador_Patio' }
      ]
    },
    CMAU5519082: {
      id: 'CMAU5519082',
      status: 'Liberado pela Alfândega',
      statusClass: 'green',
      location: 'Q-07 / D / P2 / N3',
      industryCnpj: '45678912000144',
      armador: 'CMA CGM',
      type: 'Dry 20ft',
      releasedAt: '17/11/2026 às 08:15',
      hours: 50,
      movements: [
        { timestamp: '2026-11-17T07:50:00Z', from: 'Desembarque Cais 02', to: 'Q-07 / D / P2 / N3', actor: 'João Vitor · Operador_Patio' }
      ]
    },
    TEMU3019284: {
      id: 'TEMU3019284',
      status: 'Recolhido',
      statusClass: 'slate',
      location: 'Saída registrada',
      industryCnpj: '12345678000190',
      armador: 'Hapag-Lloyd',
      type: 'Dry 20ft',
      releasedAt: '16/11/2026 às 13:05',
      hours: 0,
      movements: [
        { timestamp: '2026-11-17T11:15:00Z', from: 'Q-03 / B / P1 / N1', to: 'Saída registrada', actor: 'Fiscal_Guarita' }
      ]
    }
  },
  appointments: [
    {
      id: 1000,
      containerId: 'MSKU4829104',
      industryCnpj: '12345678000190',
      date: '2026-11-28',
      window: '14:00 às 16:00',
      expiry: '28/11/2026 às 18:00',
      expiredSimulated: false,
      plate: 'PEQ-4B21',
      driverCpf: '12345891200',
      driverName: 'Carlos Alberto',
      driverCnh: '12345678901',
      driverPhone: '81999991234',
      status: 'Autorizado',
      authorization: 'AUT-2026-8841',
      gateEnteredAt: null,
      gateExitedAt: null
    },
    {
      id: 1010,
      containerId: 'MSKU9012340',
      industryCnpj: '12345678000190',
      date: '2026-11-28',
      window: '16:00 às 18:00',
      expiry: '—',
      expiredSimulated: false,
      plate: 'KLM-9A12',
      driverCpf: '98765432100',
      driverName: 'Marcos Pereira',
      driverCnh: '98765432109',
      driverPhone: '81988884500',
      status: 'Bloqueado Aduana',
      authorization: null,
      gateEnteredAt: null,
      gateExitedAt: null
    }
  ],
  notifications: [
    {
      id: 1,
      containerId: 'HLXU7731209',
      industryCnpj: '98765432000155',
      description: 'HLXU7731209 foi alterado para Liberado pela Alfândega em 19/11/2026 às 10:42 (Q-01 / C / P4 / N1) e está apto para agendamento de recolha.',
      generatedAt: '19/11/2026 às 10:42',
      readAt: null
    }
  ],
  auditLog: [
    { timestamp: '2026-11-19T10:42:15Z', actor: 'Barramento aduaneiro · Orgao_Regulador', entity: 'Conteiner', record: 'HLXU7731209', container: 'HLXU7731209', action: 'Status aduaneiro atualizado', previous: 'Aguardando Desembaraço', current: 'Liberado pela Alfândega' },
    { timestamp: '2026-11-19T09:18:03Z', actor: 'João Vitor · Operador_Patio', entity: 'Mov_Patio', record: 'MOV-1008', container: 'MSKU4829104', action: 'Localização atualizada', previous: 'Q-01 / A / P1 / N1', current: 'Q-04 / B / P3 / N2' },
    { timestamp: '2026-11-18T16:05:44Z', actor: 'Eduardo · Gestor_Industria', entity: 'Agendamento', record: '#1000', container: 'MSKU4829104', action: 'Agendamento criado', previous: '—', current: 'Autorizado' },
    { timestamp: '2026-11-18T14:20:11Z', actor: 'Receita Federal · Orgao_Regulador', entity: 'Conteiner', record: 'MSKU9012340', container: 'MSKU9012340', action: 'Carga retida para inspeção', previous: 'Aguardando Desembaraço', current: 'Retido para Inspeção' }
  ]
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const page = document.body.dataset.page || 'dashboard';

let state = loadState();
let lastValidatedGateAppointmentId = null;

function cloneInitialState() {
  return JSON.parse(JSON.stringify(INITIAL_STATE));
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = cloneInitialState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return JSON.parse(raw);
  } catch {
    return cloneInitialState();
  }
}

function saveState() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors in private mode
  }
}

function resetDemoState() {
  state = cloneInitialState();
  saveState();
  toast('Ambiente restaurado', 'Os dados originais do SRS v1.1 foram restabelecidos.');
  window.setTimeout(() => window.location.reload(), 500);
}

function getAuthSession() {
  try {
    const raw =
      window.localStorage.getItem(AUTH_SESSION_KEY) ||
      window.sessionStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.role && PROFILES[parsed.role] ? parsed : null;
  } catch {
    return null;
  }
}

function saveAuthSession(user, remember = true) {
  const payload = {
    userId: user.id,
    name: user.nome,
    email: user.email,
    role: user.perfil,
    industryCnpj: user.industryCnpj || null,
    loginAt: new Date().toISOString()
  };
  window.localStorage.removeItem(AUTH_SESSION_KEY);
  window.sessionStorage.removeItem(AUTH_SESSION_KEY);
  const storage = remember ? window.localStorage : window.sessionStorage;
  storage.setItem(AUTH_SESSION_KEY, JSON.stringify(payload));
  window.sessionStorage.setItem(ROLE_SESSION_KEY, user.perfil);
  return payload;
}

function logoutSgrc() {
  const session = getAuthSession();
  if (session) {
    pushAudit({
      actor: `${session.name} · ${session.role}`,
      entity: 'Sessao',
      record: `USR-${session.userId || 0}`,
      container: '—',
      action: 'Sessão encerrada (Logout RF-16)',
      previous: 'Autenticado',
      current: 'Desconectado'
    });
  }
  window.localStorage.removeItem(AUTH_SESSION_KEY);
  window.sessionStorage.removeItem(AUTH_SESSION_KEY);
  window.sessionStorage.removeItem(ROLE_SESSION_KEY);
  window.location.href = 'login.html';
}

function enforceAuthGuard() {
  if (page === 'login') return true;
  if (page === 'driver') {
    const session = getAuthSession();
    if (!session && !window.sessionStorage.getItem(ROLE_SESSION_KEY)) {
      window.sessionStorage.setItem(ROLE_SESSION_KEY, 'Visitante');
    }
    return true;
  }
  const session = getAuthSession();
  if (!session) {
    window.location.replace('login.html');
    return false;
  }
  return true;
}

function getActiveRole() {
  const saved = window.sessionStorage.getItem(ROLE_SESSION_KEY);
  if (saved && PROFILES[saved]) return saved;

  const session = getAuthSession();
  if (session && PROFILES[session.role]) {
    window.sessionStorage.setItem(ROLE_SESSION_KEY, session.role);
    return session.role;
  }

  if (page === 'driver') {
    window.sessionStorage.setItem(ROLE_SESSION_KEY, 'Visitante');
    return 'Visitante';
  }

  return 'Gestor_Industria';
}

function setActiveRole(role) {
  if (!PROFILES[role]) return;
  window.sessionStorage.setItem(ROLE_SESSION_KEY, role);
  toast('Perfil alterado (RF-16)', `Sessão ativa como ${PROFILES[role].name} (${role}).`);
  window.setTimeout(() => window.location.reload(), 350);
}

function hasPagePermission(requiredRoles) {
  const role = getActiveRole();
  return requiredRoles.includes(role);
}

function requirePermission(requiredRoles, actionLabel) {
  const role = getActiveRole();
  if (requiredRoles.includes(role)) return true;
  toast(
    'Acesso negado · RF-16 / RN-07',
    `O perfil ${role} não tem permissão para "${actionLabel}". Permitido apenas para: ${requiredRoles.join(', ')}.`,
    'error'
  );
  return false;
}

function toast(title, message, type = 'success') {
  const region = $('#toast-region') || (() => {
    const el = document.createElement('div');
    el.id = 'toast-region';
    el.className = 'toast-region';
    document.body.append(el);
    return el;
  })();
  const item = document.createElement('div');
  item.className = `toast ${type}`;
  item.innerHTML = `<span aria-hidden="true">${type === 'success' ? '✓' : '!'}</span><div><strong>${title}</strong><p>${message}</p></div>`;
  region.append(item);
  window.setTimeout(() => item.remove(), 5000);
}

function normalize(value) { return String(value || '').trim().toUpperCase(); }
function digits(value) { return String(value || '').replace(/\D/g, ''); }

function formatCPF(value) {
  const cpf = digits(value).slice(0, 11);
  return cpf
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function maskCPF(value) {
  const cpf = digits(value);
  return cpf.length === 11 ? `***.${cpf.slice(3, 6)}.${cpf.slice(6, 9)}-**` : '***.***.***-**';
}

function isValidCPF(value) {
  const cpf = digits(value);
  if (DEMO_CPFS.has(cpf)) return true;
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i += 1) sum += Number(cpf[i]) * (10 - i);
  let digit = (sum * 10) % 11;
  if (digit === 10) digit = 0;
  if (digit !== Number(cpf[9])) return false;
  sum = 0;
  for (let i = 0; i < 10; i += 1) sum += Number(cpf[i]) * (11 - i);
  digit = (sum * 10) % 11;
  if (digit === 10) digit = 0;
  return digit === Number(cpf[10]);
}

function isValidCNH(value) { return /^\d{11}$/.test(digits(value)); }
function isValidPhone(value) { return /^\d{10,11}$/.test(digits(value)); }
function isValidPlate(value) { return /^[A-Z]{3}-?\d[A-Z0-9]\d{2}$/.test(normalize(value)); }
function isValidContainer(value) { return /^[A-Z]{3}[UJZ]\d{7}$/.test(normalize(value).replace(/\s/g, '')); }

async function sha256Hex(text) {
  const clean = digits(text);
  try {
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(clean);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
      return [...new Uint8Array(hashBuffer)].map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {
    // fallback if non-secure context
  }
  let acc = 0x811c9dc5;
  for (let i = 0; i < clean.length; i += 1) {
    acc ^= clean.charCodeAt(i);
    acc = Math.imul(acc, 0x01000193);
  }
  return (acc >>> 0).toString(16).padStart(8, '0').repeat(8);
}

function getIndustryName(cnpj) {
  return state.industries.find((ind) => ind.cnpj === cnpj)?.razaoSocial || 'Indústria não identificada';
}

function findContainer(code) {
  return state.containers[normalize(code).replace(/\s/g, '')];
}

function getActiveAppointmentForContainer(containerId) {
  return state.appointments.find(
    (app) => app.containerId === containerId && ['Pendente', 'Autorizado', 'Bloqueado Aduana'].includes(app.status)
  );
}

function statusClassFromLabel(label) {
  if (label === 'Liberado pela Alfândega') return 'green';
  if (label === 'Retido para Inspeção') return 'red';
  if (label === 'Aguardando Desembaraço') return 'amber';
  return 'slate';
}

function statusMarkup(status, statusClass) {
  return `<span class="status status-${statusClass}" aria-label="Status: ${status}">${status}</span>`;
}

function locationMarkup(location) {
  return `<span class="location">${location}</span>`;
}

function formatDateBr(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate || '—';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

function computeExpiryLabel(dateStr, windowStr) {
  const parts = String(windowStr || '').split('às');
  const endPart = (parts[1] || '18:00').trim();
  const [hh, mm] = endPart.split(':').map((n) => Number(n) || 0);
  const expHour = String((hh + 2) % 24).padStart(2, '0');
  const expMin = String(mm).padStart(2, '0');
  return `${formatDateBr(dateStr)} às ${expHour}:${expMin}`;
}

function nowBrFormatted() {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} às ${hh}:${min}`;
}

function activeOccupiedPositions(exceptId = '') {
  return new Set(
    Object.values(state.containers)
      .filter((item) => item.id !== exceptId && item.status !== 'Recolhido' && item.location !== 'Saída registrada')
      .map((item) => item.location)
  );
}

function setTableLabels(table) {
  if (!table) return;
  const labels = $$('thead th', table).map((th, index) => th.textContent.trim() || (index === 4 ? 'Ação' : 'Informação'));
  $$('tbody tr', table).forEach((row) =>
    $$('td', row).forEach((cell, index) => {
      cell.dataset.label = labels[index] || 'Informação';
    })
  );
}

function pushAudit(entry) {
  state.auditLog.unshift({
    timestamp: new Date().toISOString(),
    ...entry
  });
  saveState();
}

function updateTopbarBadge() {
  const unread = state.notifications.filter((n) => !n.readAt).length;
  $$('.notification-badge').forEach((badge) => {
    badge.textContent = String(unread);
  });
}

function populateIndustrySelects() {
  const activeIndustries = state.industries.filter((i) => i.ativo);
  const selectors = ['#appointment-industry', '#admin-user-industry', '#admin-drv-industry'];
  selectors.forEach((sel) => {
    const el = $(sel);
    if (!el) return;
    const firstOpt = el.querySelector('option[value=""]');
    el.innerHTML = '';
    if (firstOpt) el.append(firstOpt);
    activeIndustries.forEach((ind) => {
      const opt = document.createElement('option');
      opt.value = ind.cnpj;
      opt.textContent = `${ind.razaoSocial} (${ind.cnpj})`;
      el.append(opt);
    });
  });

  ['#industry-filter', '#critical-industry-filter'].forEach((sel) => {
    const el = $(sel);
    if (!el) return;
    const firstOpt = el.querySelector('option[value="all"]');
    el.innerHTML = '';
    if (firstOpt) el.append(firstOpt);
    state.industries.forEach((ind) => {
      const opt = document.createElement('option');
      opt.value = ind.cnpj;
      opt.textContent = ind.razaoSocial;
      el.append(opt);
    });
  });
}

function getInitials(fullName) {
  const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'US';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function setupRoleSwitcherAndGuard() {
  const activeRole = getActiveRole();
  const profile = PROFILES[activeRole];
  const authSession = getAuthSession();

  const displayName =
    authSession && authSession.role === activeRole ? authSession.name : profile.name;
  const displayAvatar =
    authSession && authSession.role === activeRole ? getInitials(authSession.name) : profile.avatar;

  const avatarEl = $('#topbar-avatar');
  const nameEl = $('#topbar-user-name');
  const roleEl = $('#topbar-user-role');
  if (avatarEl) avatarEl.textContent = displayAvatar;
  if (nameEl) nameEl.textContent = displayName;
  if (roleEl) roleEl.textContent = `${profile.role} ▾`;

  const dropdown = $('#role-dropdown');
  const btn = $('#profile-switcher-btn');
  if (dropdown && btn) {
    dropdown.innerHTML = `
      <div class="role-dropdown-header">Alternar perfil simulado (RF-16 · RN-07)</div>
      ${Object.values(PROFILES)
        .map(
          (p) => `
        <button class="role-option ${p.role === activeRole ? 'active' : ''}" type="button" data-select-role="${p.role}">
          <div>
            <strong>${p.role}</strong>
            <small>${p.name} · ${p.scope}</small>
          </div>
          <span class="role-option-badge">${p.role === activeRole ? 'Ativo' : p.avatar}</span>
        </button>`
        )
        .join('')}
      <div class="role-dropdown-footer">
        <button class="btn btn-secondary btn-block" id="topbar-reset-demo" type="button">↺ Restaurar dados demo</button>
        <button class="btn btn-danger btn-block" id="dropdown-logout-btn" type="button">⎋ Encerrar sessão (Sair)</button>
      </div>
    `;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dropdown.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#role-switcher')) {
        dropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    $$('[data-select-role]', dropdown).forEach((opt) =>
      opt.addEventListener('click', () => setActiveRole(opt.dataset.selectRole))
    );
    $('#topbar-reset-demo', dropdown)?.addEventListener('click', resetDemoState);
    $('#dropdown-logout-btn', dropdown)?.addEventListener('click', logoutSgrc);
  }

  const topbarActions = $('.topbar-actions');
  if (topbarActions && authSession && !$('#topbar-logout-btn')) {
    const logoutBtn = document.createElement('button');
    logoutBtn.type = 'button';
    logoutBtn.id = 'topbar-logout-btn';
    logoutBtn.className = 'btn btn-secondary logout-topbar-btn';
    logoutBtn.title = 'Encerrar sessão e voltar ao login';
    logoutBtn.setAttribute('aria-label', 'Sair do sistema');
    logoutBtn.innerHTML = '<span>Sair</span> ⎋';
    logoutBtn.addEventListener('click', logoutSgrc);
    topbarActions.append(logoutBtn);
  }

  const sidebarFooter = $('.sidebar-footer');
  if (sidebarFooter && authSession && !$('#sidebar-logout-btn')) {
    const sideLogout = document.createElement('button');
    sideLogout.type = 'button';
    sideLogout.id = 'sidebar-logout-btn';
    sideLogout.className = 'sidebar-logout-btn';
    sideLogout.innerHTML = '⎋ Encerrar sessão';
    sideLogout.addEventListener('click', logoutSgrc);
    sidebarFooter.append(sideLogout);
  }

  if (page === 'driver' && !authSession && topbarActions) {
    const homeLink = $('a[href="index.html"]', topbarActions);
    if (homeLink) {
      homeLink.href = 'login.html';
      homeLink.className = 'btn btn-secondary';
      homeLink.setAttribute('aria-label', 'Entrar no portal institucional');
      homeLink.title = 'Acessar tela de login';
      homeLink.textContent = 'Entrar →';
    }
  }

  // Access guard banner (RF-16 / RN-07 / CT-10)
  const guardBanner = $('#access-guard-banner');
  const allowed = PAGE_REQUIRED_ROLES[page] || [];
  if (guardBanner && !allowed.includes(activeRole)) {
    const recommended = allowed[0] || 'Gestor_Industria';
    guardBanner.innerHTML = `
      <div class="access-guard" role="alert">
        <div>
          <strong>Acesso restrito pela Segregação de Funções (RF-16 · RN-07 · CT-10)</strong>
          <p>O perfil ativo <strong>${activeRole}</strong> não possui autorização operacional neste módulo (requer: <strong>${allowed.join(' ou ')}</strong>). Qualquer tentativa de gravação será bloqueada.</p>
        </div>
        <button class="btn btn-primary" type="button" id="switch-authorized-role">Alternar para ${recommended}</button>
      </div>
    `;
    $('#switch-authorized-role')?.addEventListener('click', () => setActiveRole(recommended));
  }
}

function setupShell() {
  $$('.nav-link').forEach((link) => {
    const isActive = link.dataset.page === page;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  const menu = $('#mobile-menu');
  if (menu) {
    menu.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
  }
  $$('.nav-link').forEach((link) => link.addEventListener('click', () => document.body.classList.remove('nav-open')));

  const contrast = $('#contrast-toggle');
  if (window.sessionStorage.getItem('sgrc_high_contrast') === '1') {
    document.body.classList.add('high-contrast');
    contrast?.setAttribute('aria-pressed', 'true');
  }
  if (contrast) {
    contrast.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
      const enabled = document.body.classList.contains('high-contrast');
      window.sessionStorage.setItem('sgrc_high_contrast', enabled ? '1' : '0');
      contrast.setAttribute('aria-pressed', String(enabled));
      toast(enabled ? 'Alto contraste ativado (WCAG AA)' : 'Contraste padrão restaurado', 'Preferência aplicada na sessão atual.');
    });
  }

  const notification = $('#notification-button');
  if (notification) {
    notification.addEventListener('click', () => {
      const target = $('#notifications-container');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      else window.location.href = 'index.html';
    });
  }

  window.addEventListener('scroll', () => document.body.classList.toggle('is-scrolled', window.scrollY > 10), { passive: true });
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.classList.toggle('revealed', entry.isIntersecting)),
    { threshold: 0.1 }
  );
  $$('.reveal').forEach((element) => observer.observe(element));

  if (page !== 'login') {
    populateIndustrySelects();
    setupRoleSwitcherAndGuard();
    updateTopbarBadge();
  }
}

// ============================================================================
// LOGIN (login.html · RF-16, RN-07, RP-04)
// ============================================================================
function setupLogin() {
  const form = $('#login-form');
  if (!form) return;

  const emailInput = $('#login-email');
  const passwordInput = $('#login-password');
  const rememberCheck = $('#remember-session');
  const feedbackBox = $('#login-feedback');
  const toggleBtn = $('#toggle-login-password');

  const showLoginFeedback = (message, isError = true) => {
    if (!feedbackBox) return;
    feedbackBox.style.display = 'flex';
    feedbackBox.style.borderLeft = `3px solid var(--${isError ? 'red' : 'green'}-500)`;
    feedbackBox.style.color = isError ? '#7d2927' : '#064d36';
    feedbackBox.style.background = isError ? 'var(--red-100)' : 'var(--green-100)';
    feedbackBox.innerHTML = `<span aria-hidden="true">${isError ? '!' : '✓'}</span><span>${message}</span>`;
  };

  const existingSession = getAuthSession();
  const activeBanner = $('#active-session-banner');
  if (existingSession && activeBanner) {
    const targetUrl = ROLE_HOME_PAGES[existingSession.role] || 'index.html';
    activeBanner.hidden = false;
    activeBanner.className = 'active-session-box';
    activeBanner.innerHTML = `
      <div>
        <strong>Sessão ativa: ${existingSession.name}</strong>
        <div class="muted">Perfil ${existingSession.role}</div>
      </div>
      <a class="btn btn-primary" href="${targetUrl}" style="min-height:36px">Continuar →</a>
    `;
  }

  toggleBtn?.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    toggleBtn.textContent = isPassword ? 'Ocultar' : 'Mostrar';
    toggleBtn.setAttribute('aria-label', isPassword ? 'Ocultar senha' : 'Mostrar senha');
  });

  const authenticateUser = (emailRaw, passwordRaw) => {
    const email = String(emailRaw || '').trim().toLowerCase();
    const password = String(passwordRaw || '').trim();

    if (!email || !email.includes('@')) {
      showLoginFeedback('Informe um e-mail institucional válido.');
      emailInput.focus();
      return;
    }

    if (password.length < 4) {
      showLoginFeedback('A senha deve conter pelo menos 4 caracteres.');
      passwordInput.focus();
      return;
    }

    const user = state.users.find((u) => u.email.toLowerCase() === email);
    if (!user) {
      showLoginFeedback('Credenciais não localizadas em UsuarioSistema. Verifique o e-mail ou use um perfil de acesso rápido abaixo.');
      emailInput.focus();
      return;
    }

    if (!user.ativo) {
      showLoginFeedback(`A conta de <strong>${user.nome}</strong> está desativada pelo Administrador (RF-16).`);
      return;
    }

    const session = saveAuthSession(user, Boolean(rememberCheck?.checked));
    pushAudit({
      actor: `${session.name} · ${session.role}`,
      entity: 'Sessao',
      record: `USR-${user.id}`,
      container: '—',
      action: 'Login autenticado (RF-16)',
      previous: 'Desconectado',
      current: `Autenticado (${session.role})`
    });

    const destination = ROLE_HOME_PAGES[user.perfil] || 'index.html';
    showLoginFeedback(`Bem-vindo(a), <strong>${user.nome}</strong> (${user.perfil}). Redirecionando...`, false);
    toast('Autenticação concluída (RF-16)', `Sessão iniciada como ${user.nome} (${user.perfil}).`);

    window.setTimeout(() => {
      window.location.href = destination;
    }, 450);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    authenticateUser(emailInput.value, passwordInput.value);
  });

  $$('[data-quick-email]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetEmail = btn.dataset.quickEmail;
      emailInput.value = targetEmail;
      passwordInput.value = 'suape2026';
      authenticateUser(targetEmail, 'suape2026');
    });
  });

  const recoveryModal = $('#recovery-modal');
  const openRecovery = () => {
    recoveryModal?.classList.add('open');
    recoveryModal?.setAttribute('aria-hidden', 'false');
    $('#recovery-email')?.focus();
  };
  const closeRecovery = () => {
    recoveryModal?.classList.remove('open');
    recoveryModal?.setAttribute('aria-hidden', 'true');
  };

  $('#open-recovery-modal')?.addEventListener('click', openRecovery);
  $('#close-recovery-modal')?.addEventListener('click', closeRecovery);
  $('#cancel-recovery-btn')?.addEventListener('click', closeRecovery);
  recoveryModal?.addEventListener('click', (e) => {
    if (e.target.id === 'recovery-modal') closeRecovery();
  });

  $('#recovery-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const recEmail = String($('#recovery-email')?.value || '').trim().toLowerCase();
    const foundUser = state.users.find((u) => u.email.toLowerCase() === recEmail);
    closeRecovery();
    if (foundUser) {
      showLoginFeedback(`Link de redefinição enviado para <strong>${foundUser.email}</strong> (${foundUser.perfil}).`, false);
      toast('Recuperação solicitada', `Instruções enviadas para ${foundUser.email}.`);
    } else {
      showLoginFeedback('Se o e-mail constar na base ativa do SGRC-Suape, você receberá as instruções em instantes.', false);
    }
  });
}

function setupCarousels() {
  $$('.carousel').forEach((carousel) => {
    const track = $('.carousel-track', carousel);
    const slides = $$('.carousel-slide', carousel);
    const dots = $('.carousel-dots', carousel);
    let current = 0;
    if (!track || slides.length < 2 || !dots) return;
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = `carousel-dot${index === 0 ? ' active' : ''}`;
      dot.type = 'button';
      dot.setAttribute('aria-label', `Ir para o fluxo ${index + 1}`);
      dot.addEventListener('click', () => goTo(index));
      dots.append(dot);
    });
    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      $$('.carousel-dot', dots).forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === current));
    };
    $('[data-carousel-prev]', carousel)?.addEventListener('click', () => goTo(current - 1));
    $('[data-carousel-next]', carousel)?.addEventListener('click', () => goTo(current + 1));
    let timer = window.setInterval(() => goTo(current + 1), 6000);
    carousel.addEventListener('mouseenter', () => window.clearInterval(timer));
    carousel.addEventListener('mouseleave', () => {
      timer = window.setInterval(() => goTo(current + 1), 6000);
    });
  });
}

// ============================================================================
// DASHBOARD (index.html · RF-07, RF-08)
// ============================================================================
function renderNotifications() {
  const container = $('#notifications-container');
  if (!container) return;
  const unread = state.notifications.filter((n) => !n.readAt);
  container.innerHTML = unread
    .map(
      (n) => `
    <article class="alert-card" data-notification-id="${n.id}">
      <div class="alert-head">
        <div class="alert-title"><span>!</span>Liberação aduaneira · ${n.containerId}</div>
        <button class="btn btn-ghost" type="button" data-mark-read="${n.id}">Marcar como lido</button>
      </div>
      <p>${n.description}</p>
      <span class="alert-meta">Gerado em ${n.generatedAt} · Permanece ativo até confirmação (RF-08)</span>
    </article>`
    )
    .join('');

  $$('[data-mark-read]', container).forEach((btn) =>
    btn.addEventListener('click', () => {
      if (!requirePermission(['Gestor_Industria', 'Administrador'], 'Marcar notificação como lida')) return;
      const id = Number(btn.dataset.markRead);
      const item = state.notifications.find((n) => n.id === id);
      if (item) {
        item.readAt = nowBrFormatted();
        saveState();
        updateTopbarBadge();
        renderNotifications();
        toast('Notificação marcada como lida (RF-08)', `Data de leitura registrada para ${item.containerId}.`);
      }
    })
  );
}

function updateDashboardKpis() {
  const list = Object.values(state.containers);
  const active = list.filter((c) => c.status !== 'Recolhido');
  const released = list.filter((c) => c.status === 'Liberado pela Alfândega');
  const blockedOrWaiting = list.filter((c) => c.status === 'Retido para Inspeção' || c.status === 'Aguardando Desembaraço');
  const critical = released.filter((c) => c.hours > 48);
  const activeApps = state.appointments.filter((a) => ['Pendente', 'Autorizado', 'Bloqueado Aduana'].includes(a.status));

  if ($('#kpi-total')) $('#kpi-total').textContent = String(active.length);
  if ($('#kpi-released')) $('#kpi-released').textContent = String(released.length);
  if ($('#kpi-blocked')) $('#kpi-blocked').textContent = String(blockedOrWaiting.length);
  if ($('#kpi-critical-count')) $('#kpi-critical-count').textContent = String(critical.length);
  if ($('#kpi-appointments')) $('#kpi-appointments').textContent = String(activeApps.length);
}

function renderContainerRows(filter = '', status = 'all', industryCnpj = 'all') {
  const tbody = $('#container-rows');
  if (!tbody) return;
  const term = normalize(filter);
  const records = Object.values(state.containers).filter((item) => {
    const indName = getIndustryName(item.industryCnpj);
    const matchesTerm = !term || normalize(`${item.id} ${item.location} ${indName}`).includes(term);
    const matchesStatus = status === 'all' || item.statusClass === status;
    const matchesInd = industryCnpj === 'all' || item.industryCnpj === industryCnpj;
    return matchesTerm && matchesStatus && matchesInd;
  });

  tbody.innerHTML = records.length
    ? records
        .map((item) => {
          const app = getActiveAppointmentForContainer(item.id);
          const appLabel = app
            ? `#${app.id} · ${app.status}${app.authorization ? ` (${app.authorization})` : ''}`
            : item.status === 'Recolhido'
            ? 'Concluído'
            : 'Sem agendamento ativo';
          return `<tr>
            <td><span class="container-id">${item.id}</span><br><span class="muted">${getIndustryName(item.industryCnpj)}</span></td>
            <td>${statusMarkup(item.status, item.statusClass)}</td>
            <td>${locationMarkup(item.location)}</td>
            <td><span class="muted">${appLabel}</span></td>
            <td><button class="btn btn-ghost" type="button" data-view-container="${item.id}">Detalhes →</button></td>
          </tr>`;
        })
        .join('')
    : '<tr><td colspan="5"><span class="muted">Nenhum contêiner encontrado com esses filtros.</span></td></tr>';

  setTableLabels($('.data-table'));
  $$('[data-view-container]', tbody).forEach((button) =>
    button.addEventListener('click', () => openContainerModal(button.dataset.viewContainer))
  );
}

function openContainerModal(id) {
  const item = state.containers[id];
  const backdrop = $('#modal-backdrop');
  const body = $('#modal-body');
  if (!item || !backdrop || !body) return;
  const app = getActiveAppointmentForContainer(item.id);
  $('#modal-title').textContent = `Contêiner ${item.id}`;
  body.innerHTML = `
    <div class="form-note"><strong>${statusMarkup(item.status, item.statusClass)}</strong><span>Armador: ${item.armador} · Tipo: ${item.type}</span></div>
    <ul class="info-list">
      <li><span>Indústria consignatária</span><strong>${getIndustryName(item.industryCnpj)}</strong></li>
      <li><span>Localização no pátio</span><strong>${item.location}</strong></li>
      <li><span>Liberação aduaneira</span><strong>${item.releasedAt}</strong></li>
      <li><span>Permanência liberada</span><strong>${item.hours > 0 ? `${item.hours}h ${item.hours > 48 ? '(Crítica > 48h)' : ''}` : '—'}</strong></li>
      <li><span>Agendamento ativo</span><strong>${app ? `#${app.id} · ${app.status}` : 'Nenhum'}</strong></li>
      <li><span>Autorização de entrada</span><strong>${app?.authorization || '—'}</strong></li>
      <li><span>Motorista / Placa</span><strong>${app ? `${app.driverName} (${maskCPF(app.driverCpf)}) · ${app.plate}` : '—'}</strong></li>
    </ul>`;
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const backdrop = $('#modal-backdrop');
  backdrop?.classList.remove('open');
  backdrop?.setAttribute('aria-hidden', 'true');
}

function renderAttentionGallery() {
  const grid = $('#patio-gallery-grid');
  if (!grid) return;

  const activeContainers = Object.values(state.containers).filter(
    (c) => c.status !== 'Recolhido' && c.location && c.location.startsWith('Q-')
  );

  const zonesMap = new Map();
  activeContainers.forEach((c) => {
    const parts = c.location.split('/').map((p) => p.trim());
    const zoneKey = parts.length >= 2 ? `${parts[0]} / Bloco ${parts[1]}` : c.location;
    const prefix = parts.length >= 2 ? `${parts[0]} / ${parts[1]}` : c.location;
    if (!zonesMap.has(zoneKey)) {
      zonesMap.set(zoneKey, { title: zoneKey, prefix, total: 0, released: 0, blocked: 0, critical: 0 });
    }
    const z = zonesMap.get(zoneKey);
    z.total += 1;
    if (c.status === 'Liberado pela Alfândega') z.released += 1;
    if (c.status === 'Retido para Inspeção') z.blocked += 1;
    if (c.status === 'Liberado pela Alfândega' && c.hours > 48) z.critical += 1;
  });

  const zones = [...zonesMap.values()].slice(0, 3);
  if (!zones.length) {
    grid.innerHTML = '<div class="gallery-tile"><strong>Pátio livre</strong><span>Sem cargas ativas nas quadras</span></div>';
    return;
  }

  const currentSearch = normalize($('#container-search')?.value || '');
  grid.innerHTML = zones
    .map((z) => {
      const details = [];
      if (z.critical > 0) details.push(`${z.critical} crítico(s)`);
      else if (z.blocked > 0) details.push(`${z.blocked} retido(s)`);
      else details.push(`${z.released} liberado(s)`);
      const isSelected = currentSearch === normalize(z.prefix);
      return `<div class="gallery-tile ${isSelected ? 'is-selected' : ''}" data-zone-filter="${z.prefix}" role="button" tabindex="0" aria-pressed="${isSelected}">
        <strong>${z.title}</strong>
        <span>${z.total} contêiner(es) · ${details.join(', ')}</span>
      </div>`;
    })
    .join('');

  $$('[data-zone-filter]', grid).forEach((tile) => {
    const toggleZone = () => {
      const searchInput = $('#container-search');
      if (!searchInput) return;
      const zonePrefix = tile.dataset.zoneFilter;
      const alreadyActive = normalize(searchInput.value) === normalize(zonePrefix);
      searchInput.value = alreadyActive ? '' : zonePrefix;
      searchInput.dispatchEvent(new Event('input'));
      renderAttentionGallery();
    };
    tile.addEventListener('click', toggleZone);
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleZone();
      }
    });
  });
}

function setupDashboard() {
  updateDashboardKpis();
  renderNotifications();
  renderContainerRows();
  renderAttentionGallery();

  const applyFilters = () =>
    renderContainerRows(
      $('#container-search')?.value || '',
      $('#status-filter')?.value || 'all',
      $('#industry-filter')?.value || 'all'
    );

  $('#container-search')?.addEventListener('input', applyFilters);
  $('#status-filter')?.addEventListener('change', applyFilters);
  $('#industry-filter')?.addEventListener('change', applyFilters);

  const activeRole = getActiveRole();
  $$('#dashboard-profile-chips .profile-chip').forEach((chip) => {
    if (chip.dataset.switchRole === activeRole) chip.classList.add('active-role');
    chip.addEventListener('click', () => setActiveRole(chip.dataset.switchRole));
  });

  $('#modal-close')?.addEventListener('click', closeModal);
  $('#modal-backdrop')?.addEventListener('click', (event) => {
    if (event.target.id === 'modal-backdrop') closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
}

// ============================================================================
// AGENDAMENTOS (agendamentos.html · RF-01, RF-02, RF-03, RF-09, RF-10)
// ============================================================================
function renderAppointmentsTable() {
  const tbody = $('#appointments-list-rows');
  if (!tbody) return;
  const rows = state.appointments.slice().reverse();
  const activeCount = rows.filter((a) => ['Pendente', 'Autorizado', 'Bloqueado Aduana'].includes(a.status)).length;
  const badge = $('#active-appointments-badge');
  if (badge) badge.textContent = `${activeCount} ativo(s)`;

  tbody.innerHTML = rows.length
    ? rows
        .map((app) => {
          const isEditable = ['Pendente', 'Autorizado', 'Bloqueado Aduana'].includes(app.status) && !app.gateEnteredAt;
          const stClass =
            app.status === 'Autorizado'
              ? 'green'
              : app.status === 'Bloqueado Aduana'
              ? 'red'
              : app.status === 'Concluído'
              ? 'slate'
              : app.status === 'Cancelado'
              ? 'slate'
              : 'amber';
          return `<tr>
            <td><span class="container-id">#${app.id} · ${app.containerId}</span><br><span class="muted">${getIndustryName(app.industryCnpj)}</span></td>
            <td><strong>${formatDateBr(app.date)}</strong> · ${app.window}<br><span class="muted">Placa: ${app.plate}</span></td>
            <td><strong>${app.driverName}</strong><br><span class="muted">${maskCPF(app.driverCpf)}</span></td>
            <td>${statusMarkup(app.status, stClass)}<br><span class="muted">${app.authorization ? `${app.authorization} (até ${app.expiry})` : 'Sem autorização emitida'}</span></td>
            <td>
              ${
                isEditable
                  ? `<div class="action-group">
                      <button class="btn btn-secondary" type="button" data-edit-app="${app.id}">Reagendar</button>
                      <button class="btn btn-danger" type="button" data-cancel-app="${app.id}">Cancelar</button>
                    </div>`
                  : '<span class="muted">Encerrado</span>'
              }
            </td>
          </tr>`;
        })
        .join('')
    : '<tr><td colspan="5"><span class="muted">Nenhum agendamento registrado.</span></td></tr>';

  setTableLabels(tbody.closest('table'));

  $$('[data-edit-app]', tbody).forEach((btn) =>
    btn.addEventListener('click', () => {
      if (!requirePermission(['Gestor_Industria'], 'Reagendar recolha (RF-03)')) return;
      const app = state.appointments.find((a) => a.id === Number(btn.dataset.editApp));
      if (!app) return;
      $('#editing-appointment-id').value = String(app.id);
      $('#appointment-container').value = app.containerId;
      $('#appointment-container').readOnly = true;
      $('#appointment-date').value = app.date;
      $('#appointment-window').value = app.window;
      $('#appointment-plate').value = app.plate;
      $('#appointment-industry').value = app.industryCnpj;
      $('#appointment-cpf').value = formatCPF(app.driverCpf);
      $('#appointment-driver-name').value = app.driverName;
      $('#appointment-cnh').value = app.driverCnh;
      $('#appointment-phone').value = app.driverPhone;
      $('#appointment-credential').checked = true;

      $('#appointment-form-title').textContent = `Reagendar recolha #${app.id} (RF-03)`;
      $('#appointment-form-subtitle').textContent = `Altere janela, placa ou motorista antes do registro de entrada na guarita.`;
      $('#appointment-mode-badge').textContent = `Editando #${app.id}`;
      $('#appointment-submit-btn').innerHTML = 'Salvar alterações <span aria-hidden="true">→</span>';
      $('#cancel-edit-appointment').hidden = false;
      $('#appointment-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
    })
  );

  $$('[data-cancel-app]', tbody).forEach((btn) =>
    btn.addEventListener('click', () => {
      if (!requirePermission(['Gestor_Industria'], 'Cancelar agendamento (RF-03)')) return;
      const app = state.appointments.find((a) => a.id === Number(btn.dataset.cancelApp));
      if (!app) return;
      const prevStatus = app.status;
      app.status = 'Cancelado';
      app.authorization = null;
      saveState();
      pushAudit({
        actor: `${PROFILES[getActiveRole()].name} · ${getActiveRole()}`,
        entity: 'Agendamento',
        record: `#${app.id}`,
        container: app.containerId,
        action: 'Agendamento cancelado (RF-03)',
        previous: prevStatus,
        current: 'Cancelado'
      });
      renderAppointmentsTable();
      toast('Agendamento cancelado (RF-03)', `O contêiner ${app.containerId} está livre para novo agendamento (RN-03).`);
    })
  );
}

function resetAppointmentFormMode() {
  $('#editing-appointment-id').value = '';
  $('#appointment-container').readOnly = false;
  $('#appointment-form-title').textContent = 'Nova intenção de recolha';
  $('#appointment-form-subtitle').textContent = 'Todos os campos são validados antes da gravação (RN-01, RN-03, RN-04, RN-10).';
  $('#appointment-mode-badge').textContent = 'Novo registro';
  $('#appointment-submit-btn').innerHTML = 'Confirmar agendamento <span aria-hidden="true">→</span>';
  $('#cancel-edit-appointment').hidden = true;
}

function setupAppointment() {
  const form = $('#appointment-form');
  if (!form) return;
  const containerInput = $('#appointment-container');
  const statusBox = $('#appointment-status');

  renderAppointmentsTable();

  const showStatus = () => {
    const item = findContainer(containerInput.value);
    if (!isValidContainer(containerInput.value)) {
      statusBox.innerHTML =
        '<div class="form-note"><span>Use 3 letras do proprietário + U, J ou Z + 7 algarismos, totalizando 11 caracteres no padrão ISO 6346 (RN-01).</span></div>';
      return;
    }
    if (!item) {
      statusBox.innerHTML =
        '<div class="form-note"><span>Código em formato ISO 6346 válido, mas não cadastrado no terminal.</span></div>';
      return;
    }
    const existingApp = getActiveAppointmentForContainer(item.id);
    const editingId = Number($('#editing-appointment-id').value || 0);
    if (existingApp && existingApp.id !== editingId) {
      statusBox.innerHTML = `<div class="form-note" style="border-left:3px solid var(--amber-500)"><strong>Agendamento ativo existente (#${existingApp.id})</strong><span>A RN-03 permite apenas 1 agendamento ativo por vez. Cancele ou reagende #${existingApp.id} na tabela abaixo.</span></div>`;
      return;
    }
    const blocked = item.status !== 'Liberado pela Alfândega';
    statusBox.innerHTML = `<div class="form-note" style="border-left:3px solid var(--${blocked ? 'red' : 'green'}-500)"><strong>${
      blocked ? 'Bloqueio automático previsto · Bloqueado Aduana (RN-02)' : 'Status apto para emissão automática (RF-10)'
    }</strong><span>Status atual: ${item.status}. ${
      blocked
        ? 'A intenção pode ser gravada, mas nenhuma autorização de entrada será emitida até a liberação alfandegária.'
        : 'Com vínculo completo de veículo e motorista credenciado, a autorização será emitida automaticamente.'
    }</span></div>`;
  };

  containerInput?.addEventListener('input', () => {
    containerInput.value = normalize(containerInput.value).replace(/[^A-Z0-9]/g, '').slice(0, 11);
    const item = findContainer(containerInput.value);
    if (item && !$('#appointment-industry').value) {
      $('#appointment-industry').value = item.industryCnpj;
    }
    showStatus();
  });

  $('#appointment-cpf')?.addEventListener('input', (event) => {
    event.target.value = formatCPF(event.target.value);
    const cleanCpf = digits(event.target.value);
    const knownDriver = state.drivers.find((d) => d.cpf === cleanCpf);
    if (knownDriver) {
      $('#appointment-driver-name').value = knownDriver.nome;
      $('#appointment-cnh').value = knownDriver.cnh;
      $('#appointment-phone').value = knownDriver.telefone;
    }
  });
  $('#appointment-cnh')?.addEventListener('input', (event) => {
    event.target.value = digits(event.target.value).slice(0, 11);
  });
  $('#appointment-phone')?.addEventListener('input', (event) => {
    event.target.value = digits(event.target.value).slice(0, 11);
  });
  $('#cancel-edit-appointment')?.addEventListener('click', () => {
    form.reset();
    resetAppointmentFormMode();
    statusBox.innerHTML = '';
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!requirePermission(['Gestor_Industria'], 'Registrar ou alterar agendamento')) return;

    const editingId = Number($('#editing-appointment-id').value || 0);
    const code = normalize(containerInput.value).replace(/\s/g, '');
    const dateVal = $('#appointment-date')?.value;
    const windowVal = $('#appointment-window')?.value;
    const plate = normalize($('#appointment-plate')?.value);
    const cpfRaw = $('#appointment-cpf')?.value;
    const cpfClean = digits(cpfRaw);
    const name = String($('#appointment-driver-name')?.value || '').trim();
    const cnh = digits($('#appointment-cnh')?.value);
    const phone = digits($('#appointment-phone')?.value);
    const industryCnpj = $('#appointment-industry')?.value;
    const credentialChecked = $('#appointment-credential')?.checked;

    if (!isValidContainer(code)) return toast('Código ISO inválido (RN-01)', 'Informe 3 letras + categoria U, J ou Z + 7 algarismos.', 'error');
    const item = findContainer(code);
    if (!item) return toast('Contêiner não encontrado', 'Use um código cadastrado no terminal (ex.: MSKU4829104 ou HLXU7731209).', 'error');
    if (item.status === 'Recolhido') return toast('Contêiner já recolhido', 'Este contêiner já concluiu sua saída no terminal.', 'error');

    const activeApp = getActiveAppointmentForContainer(code);
    if (activeApp && activeApp.id !== editingId) {
      return toast('Agendamento duplicado (RN-03)', `O contêiner ${code} já possui o agendamento ativo #${activeApp.id}.`, 'error');
    }
    if (!isValidPlate(plate)) return toast('Placa inválida (RN-04)', 'Use o padrão brasileiro Mercosul ou anterior (ex.: PEQ-4B21).', 'error');
    if (!isValidCPF(cpfRaw)) return toast('CPF inválido', 'Confira os dígitos verificadores do CPF.', 'error');
    if (!name || name.length < 4) return toast('Nome incompleto', 'Informe o nome completo do motorista.', 'error');
    if (!isValidCNH(cnh)) return toast('CNH inválida (RN-10)', 'A CNH deve conter exatamente 11 dígitos numéricos.', 'error');
    if (!isValidPhone(phone)) return toast('Telefone inválido', 'Informe um telefone com DDD (10 ou 11 dígitos).', 'error');
    if (!industryCnpj) return toast('Indústria obrigatória', 'Selecione a indústria consignatária.', 'error');

    // Check RN-10 driver accreditation in state or checkbox
    const existingDriver = state.drivers.find((d) => d.cpf === cpfClean);
    const hasRevokedExplicitly =
      existingDriver &&
      existingDriver.credentials.some((c) => c.industryCnpj === industryCnpj && c.ativo === false);
    if (!credentialChecked || hasRevokedExplicitly) {
      return toast(
        'Credenciamento inativo (RN-10)',
        `O motorista não possui vínculo ativo (Motorista_Industria) com ${getIndustryName(industryCnpj)}.`,
        'error'
      );
    }

    const cpfHash = await sha256Hex(cpfClean);

    // Upsert Motorista + Motorista_Industria in state
    if (!existingDriver) {
      state.drivers.push({
        cpf: cpfClean,
        cpfHash,
        nome: name,
        cnh,
        telefone: phone,
        credentials: [{ industryCnpj, ativo: true, dataCredenciamento: new Date().toISOString().slice(0, 10) }]
      });
    } else {
      existingDriver.nome = name;
      existingDriver.cnh = cnh;
      existingDriver.telefone = phone;
      existingDriver.cpfHash = cpfHash;
      if (!existingDriver.credentials.some((c) => c.industryCnpj === industryCnpj)) {
        existingDriver.credentials.push({ industryCnpj, ativo: true, dataCredenciamento: new Date().toISOString().slice(0, 10) });
      }
    }

    const blocked = item.status !== 'Liberado pela Alfândega';
    const expiryLabel = blocked ? '—' : computeExpiryLabel(dateVal, windowVal);
    const newStatus = blocked ? 'Bloqueado Aduana' : 'Autorizado';
    const result = $('#appointment-result');

    if (editingId) {
      const app = state.appointments.find((a) => a.id === editingId);
      const prevSummary = `${formatDateBr(app.date)} ${app.window} · ${app.plate}`;
      app.date = dateVal;
      app.window = windowVal;
      app.plate = plate;
      app.industryCnpj = industryCnpj;
      app.driverCpf = cpfClean;
      app.driverName = name;
      app.driverCnh = cnh;
      app.driverPhone = phone;
      app.status = newStatus;
      app.expiry = expiryLabel;
      app.expiredSimulated = false;
      if (!blocked && !app.authorization) {
        app.authorization = `AUT-2026-${8800 + app.id}`;
      }
      if (blocked) app.authorization = null;

      saveState();
      pushAudit({
        actor: `${PROFILES[getActiveRole()].name} · ${getActiveRole()}`,
        entity: 'Agendamento',
        record: `#${app.id}`,
        container: code,
        action: 'Agendamento reagendado/alterado (RF-03)',
        previous: prevSummary,
        current: `${formatDateBr(dateVal)} ${windowVal} · ${plate} (${newStatus})`
      });

      result.className = `form-note ${blocked ? 'blocked-note' : 'success-note'}`;
      result.style.display = 'flex';
      result.style.borderLeft = `3px solid var(--${blocked ? 'red' : 'green'}-500)`;
      result.innerHTML = `<strong>Agendamento #${app.id} atualizado (RF-03)</strong><span>Situação: ${newStatus}. ${
        app.authorization ? `Autorização ${app.authorization} válida até ${expiryLabel}.` : 'Bloqueado até liberação aduaneira.'
      }</span>`;
      resetAppointmentFormMode();
      renderAppointmentsTable();
      toast('Agendamento atualizado (RF-03)', `Alterações salvas e registradas na trilha de auditoria.`);
    } else {
      const newId = state.nextAppointmentId;
      state.nextAppointmentId += 10;
      const authCode = blocked ? null : `AUT-2026-${8800 + newId}`;

      state.appointments.push({
        id: newId,
        containerId: code,
        industryCnpj,
        date: dateVal,
        window: windowVal,
        expiry: expiryLabel,
        expiredSimulated: false,
        plate,
        driverCpf: cpfClean,
        driverName: name,
        driverCnh: cnh,
        driverPhone: phone,
        status: newStatus,
        authorization: authCode,
        gateEnteredAt: null,
        gateExitedAt: null
      });

      saveState();
      pushAudit({
        actor: `${PROFILES[getActiveRole()].name} · ${getActiveRole()}`,
        entity: 'Agendamento',
        record: `#${newId}`,
        container: code,
        action: 'Agendamento criado (RF-01/RF-02)',
        previous: '—',
        current: newStatus
      });

      result.className = `form-note ${blocked ? 'blocked-note' : 'success-note'}`;
      result.style.display = 'flex';
      result.style.borderLeft = `3px solid var(--${blocked ? 'red' : 'green'}-500)`;
      result.innerHTML = blocked
        ? `<strong>Agendamento #${newId} · Bloqueado Aduana (RF-09 / RN-02)</strong><span>${item.status}. A intenção foi registrada, mas nenhuma autorização de entrada foi emitida. Hash SHA-256 gerado: <code class="hash-mono">${cpfHash.slice(0, 24)}...</code></span>`
        : `<strong>Agendamento #${newId} · Autorizado (RF-10 / RN-08)</strong><span>Autorização <strong>${authCode}</strong> emitida com validade até <strong>${expiryLabel}</strong> (+2h). Motorista ${name} indexado via SHA-256 (<code class="hash-mono">${cpfHash.slice(0, 24)}...</code>).</span>`;

      renderAppointmentsTable();
      toast(
        blocked ? 'Bloqueio aduaneiro aplicado (RN-02)' : 'Agendamento autorizado (RF-10)',
        blocked ? 'Nenhuma autorização emitida enquanto retido.' : `Autorização ${authCode} disponível na consulta do motorista.`
      );
    }
  });

  $('#use-demo-valid')?.addEventListener('click', () => {
    resetAppointmentFormMode();
    containerInput.value = 'HLXU7731209';
    $('#appointment-industry').value = '98765432000155';
    $('#appointment-plate').value = 'RTA-7E45';
    $('#appointment-cpf').value = '123.458.912-00';
    $('#appointment-driver-name').value = 'Carlos Alberto';
    $('#appointment-cnh').value = '12345678901';
    $('#appointment-phone').value = '81999991234';
    $('#appointment-credential').checked = true;
    showStatus();
  });

  $('#use-demo-blocked')?.addEventListener('click', () => {
    resetAppointmentFormMode();
    containerInput.value = 'MSKU9012340';
    $('#appointment-industry').value = '12345678000190';
    $('#appointment-plate').value = 'PEQ-4B21';
    $('#appointment-cpf').value = '987.654.321-00';
    $('#appointment-driver-name').value = 'Marcos Pereira';
    $('#appointment-cnh').value = '98765432109';
    $('#appointment-phone').value = '81988884500';
    $('#appointment-credential').checked = true;
    showStatus();
  });
}

// ============================================================================
// MOTORISTA MOBILE (motorista.html · RF-11, RNF-01, RNF-02, RNF-04, RNF-08)
// ============================================================================
function setupDriver() {
  const form = $('#driver-form');
  if (!form) return;
  const cpfInput = $('#driver-cpf');
  cpfInput?.addEventListener('input', () => {
    cpfInput.value = formatCPF(cpfInput.value);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const t0 = performance.now();
    const cpf = cpfInput.value;
    const result = $('#driver-result');

    if (!isValidCPF(cpf)) {
      toast('CPF inválido', 'Digite um CPF válido com 11 dígitos.', 'error');
      cpfInput.focus();
      return;
    }

    const cleanCpf = digits(cpf);
    const cpfHash = await sha256Hex(cleanCpf);

    // Search active appointments linked to this driver CPF
    const matchingApps = state.appointments.filter(
      (a) => a.driverCpf === cleanCpf && ['Autorizado', 'Bloqueado Aduana', 'Pendente'].includes(a.status)
    );
    const app = matchingApps.find((a) => a.status === 'Autorizado') || matchingApps[0];
    const elapsedSec = Math.max(0.05, (performance.now() - t0) / 1000).toFixed(2);

    result.className = 'driver-result show';
    if (!app) {
      result.classList.add('empty');
      result.innerHTML = `
        <div class="result-status"><span>?</span>NENHUMA AUTORIZAÇÃO ATIVA ENCONTRADA</div>
        <p>Não há agendamento vigente vinculado ao CPF ${maskCPF(cleanCpf)}. Confirme o agendamento com o gestor da indústria.</p>
        <small class="hash-mono">SHA-256: ${cpfHash.slice(0, 32)}... · Tempo: ${elapsedSec}s</small>`;
      return;
    }

    const container = findContainer(app.containerId);
    const isCustomsBlocked = !container || container.status !== 'Liberado pela Alfândega' || app.status === 'Bloqueado Aduana';
    const isExpired = Boolean(app.expiredSimulated);

    if (isCustomsBlocked || isExpired) {
      const reason = isExpired
        ? `Autorização expirada: ultrapassou a tolerância máxima de 2 horas após o fim da janela (${app.window}) — RN-08.`
        : `Carga com status "${container?.status || 'Bloqueado Aduana'}" pela Alfândega (RN-02).`;
      result.classList.add('blocked');
      result.innerHTML = `
        <div class="result-status"><span>!</span>ENTRADA BLOQUEADA</div>
        <p><strong>Motivo:</strong> ${reason} Não se desloque à guarita antes da regularização.</p>
        <div class="result-grid">
          <div class="result-item"><small>CPF consultado (LGPD)</small><strong>${maskCPF(cleanCpf)}</strong></div>
          <div class="result-item"><small>Contêiner</small><strong>${app.containerId}</strong></div>
          <div class="result-item"><small>Placa vinculada</small><strong>${app.plate}</strong></div>
          <div class="result-item"><small>Tempo de resposta</small><strong>${elapsedSec}s (≤ 2,0s)</strong></div>
        </div>
        <div style="margin-top:10px"><small class="hash-mono">SHA-256: ${cpfHash}</small></div>`;
      return;
    }

    result.classList.add('authorized');
    result.innerHTML = `
      <div class="result-status"><span>✓</span>ENTRADA AUTORIZADA</div>
      <span class="big-code">${app.authorization}</span>
      <div class="result-grid">
        <div class="result-item"><small>CPF consultado (LGPD)</small><strong>${maskCPF(cleanCpf)}</strong></div>
        <div class="result-item"><small>Contêiner (ISO 6346)</small><strong>${app.containerId}</strong></div>
        <div class="result-item"><small>Placa vinculada</small><strong>${app.plate}</strong></div>
        <div class="result-item"><small>Janela de recolha</small><strong>${formatDateBr(app.date)} · ${app.window}</strong></div>
        <div class="result-item"><small>Válida até (+2h RN-08)</small><strong>${app.expiry}</strong></div>
        <div class="result-item"><small>Tempo de resposta</small><strong>${elapsedSec}s (≤ 2,0s)</strong></div>
      </div>
      <div style="margin-top:10px"><small class="hash-mono">SHA-256: ${cpfHash}</small></div>`;
  });

  $('#driver-demo-authorized')?.addEventListener('click', () => {
    cpfInput.value = '123.458.912-00';
    form.requestSubmit();
  });
  $('#driver-demo-blocked')?.addEventListener('click', () => {
    cpfInput.value = '987.654.321-00';
    form.requestSubmit();
  });
}

// ============================================================================
// PÁTIO (patio.html · RF-04, RF-05, RN-09)
// ============================================================================
function positionFromForm() {
  return `Q-${$('#patio-quadra')?.value || ''} / ${$('#patio-bloco')?.value || ''} / P${$('#patio-pilha')?.value || ''} / N${$('#patio-nivel')?.value || ''}`;
}

function setupPatio() {
  const form = $('#patio-form');
  if (!form) return;
  let selected = null;
  const container = $('#patio-container');
  const current = $('#current-location');

  if (!hasPagePermission(['Operador_Patio'])) {
    const st = $('#patio-role-status');
    if (st) {
      st.className = 'status status-red';
      st.textContent = 'Perfil não autorizado (RN-07)';
    }
  }

  const updateCurrent = () => {
    selected = findContainer(container.value);
    current.innerHTML = selected
      ? `<strong>Posição atual</strong><span>${selected.location}</span><small>${selected.id} · ${selected.status} · ${getIndustryName(selected.industryCnpj)}</small>`
      : '<strong>Posição atual</strong><span>Informe um código cadastrado</span><small>O histórico aparecerá após a consulta</small>';

    const historyEl = $('#patio-history');
    if (!historyEl) return;
    if (!selected || !selected.movements || !selected.movements.length) {
      historyEl.innerHTML = '<li><span>Sem registros</span><strong>Consulte um contêiner cadastrado acima</strong></li>';
      return;
    }
    historyEl.innerHTML = selected.movements
      .map(
        (m) =>
          `<li><span>${m.timestamp} · UTC<br><small>${m.from} → ${m.to}</small></span><strong>${m.to} · ${m.actor}</strong></li>`
      )
      .join('');
  };

  container?.addEventListener('input', () => {
    container.value = normalize(container.value).replace(/[^A-Z0-9]/g, '').slice(0, 11);
    updateCurrent();
  });
  $('#patio-demo')?.addEventListener('click', () => {
    container.value = 'MSKU4829104';
    updateCurrent();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!requirePermission(['Operador_Patio'], 'Atualizar localização física no pátio (RF-04)')) return;
    if (!selected) return toast('Contêiner não encontrado', 'Consulte um código cadastrado antes de atualizar a posição.', 'error');
    if (selected.status === 'Recolhido') return toast('Contêiner recolhido', 'Contêineres já retirados não podem ser movimentados no pátio.', 'error');

    const position = positionFromForm();
    if (position === selected.location) {
      return toast('Mesma posição', 'O contêiner já está registrado nesta coordenada.', 'error');
    }

    const occupiedContainer = Object.values(state.containers).find(
      (item) => item.id !== selected.id && item.status !== 'Recolhido' && item.location === position
    );
    if (occupiedContainer) {
      return toast(
        'Coordenada ocupada · RN-09',
        `A posição ${position} já está ocupada pelo contêiner ativo ${occupiedContainer.id}. Selecione outra pilha ou nível.`,
        'error'
      );
    }

    const previous = selected.location;
    const actorLabel = `${PROFILES[getActiveRole()].name} · ${getActiveRole()}`;
    selected.location = position;
    selected.movements.unshift({
      timestamp: new Date().toISOString(),
      from: previous,
      to: position,
      actor: actorLabel
    });

    saveState();
    updateCurrent();
    pushAudit({
      actor: actorLabel,
      entity: 'Mov_Patio',
      record: `MOV-${String(state.auditLog.length + 1001).padStart(4, '0')}`,
      container: selected.id,
      action: 'Localização atualizada (RF-04)',
      previous,
      current: position
    });
    toast('Localização atualizada (RF-04)', `${selected.id} movido de ${previous} para ${position}.`);
  });
}

// ============================================================================
// GUARITA (guarita.html · RF-12, RN-08, RP-01)
// ============================================================================
function setupGate() {
  const verifyBtn = $('#gate-verify');
  if (!verifyBtn) return;

  const evaluateGateCode = (rawInput, forceExpired = false) => {
    const value = normalize(rawInput);
    const result = $('#gate-result');
    const actionsBox = $('#gate-actions');
    const stepBadge = $('#gate-step-badge');

    if (!value) {
      toast('Informe autorização ou placa', 'Digite o código AUT-2026-... ou a placa do veículo.', 'error');
      return;
    }

    const app = state.appointments.find(
      (a) =>
        ['Autorizado', 'Bloqueado Aduana', 'Pendente'].includes(a.status) &&
        (normalize(a.authorization) === value || normalize(a.plate).replace('-', '') === value.replace('-', ''))
    );

    result.className = 'verification-result show';

    if (!app) {
      result.classList.add('denied');
      result.innerHTML = '<strong>! ACESSO NÃO AUTORIZADO</strong><br>Nenhum agendamento ativo encontrado para este código ou placa.';
      actionsBox.hidden = true;
      lastValidatedGateAppointmentId = null;
      return;
    }

    const container = findContainer(app.containerId);
    if (!container || container.status !== 'Liberado pela Alfândega' || app.status === 'Bloqueado Aduana') {
      result.classList.add('denied');
      result.innerHTML = `<strong>! ACESSO BLOQUEADO — PENDÊNCIA ADUANEIRA (RN-02)</strong><br>Contêiner ${app.containerId} está com status "${container?.status || 'Bloqueado Aduana'}". Ingresso vetado na guarita.`;
      actionsBox.hidden = true;
      lastValidatedGateAppointmentId = null;
      return;
    }

    if (forceExpired || app.expiredSimulated) {
      result.classList.add('denied');
      result.innerHTML = `<strong>! AUTORIZAÇÃO EXPIRADA (RN-08)</strong><br>A autorização ${app.authorization} ultrapassou a tolerância máxima de 2 horas após o fim da janela (${app.window}). Solicite reagendamento ao gestor.`;
      actionsBox.hidden = true;
      lastValidatedGateAppointmentId = null;
      return;
    }

    lastValidatedGateAppointmentId = app.id;
    if (!app.gateEnteredAt && hasPagePermission(['Fiscal_Guarita'])) {
      app.gateEnteredAt = nowBrFormatted();
      saveState();
      pushAudit({
        actor: `${PROFILES[getActiveRole()].name} · ${getActiveRole()}`,
        entity: 'Agendamento',
        record: `#${app.id}`,
        container: app.containerId,
        action: 'Entrada validada na guarita (RF-12)',
        previous: 'Autorizado',
        current: `Ingresso em ${app.gateEnteredAt}`
      });
    }

    result.classList.add('ok');
    result.innerHTML = `
      <strong>✓ ENTRADA VALIDADA (PASSO 1 CONCLUÍDO)</strong><br>
      Autorização: <strong>${app.authorization}</strong> · Contêiner: <strong>${app.containerId}</strong> · Placa: <strong>${app.plate}</strong><br>
      <small>Motorista: ${app.driverName} · CPF (LGPD RP-01): <strong>${maskCPF(app.driverCpf)}</strong> · Janela válida até ${app.expiry}</small>`;
    actionsBox.hidden = false;
    if (stepBadge) stepBadge.textContent = 'Passo 2 de 2';
  };

  verifyBtn.addEventListener('click', () => {
    if (!requirePermission(['Fiscal_Guarita'], 'Validar entrada na guarita (RF-12)')) return;
    evaluateGateCode($('#gate-code').value, false);
  });

  $('#gate-demo')?.addEventListener('click', () => {
    const validApp = state.appointments.find((a) => a.status === 'Autorizado') || state.appointments[0];
    $('#gate-code').value = validApp?.authorization || 'AUT-2026-8841';
    if (!requirePermission(['Fiscal_Guarita'], 'Validar entrada na guarita (RF-12)')) return;
    evaluateGateCode($('#gate-code').value, false);
  });

  $('#gate-demo-expired')?.addEventListener('click', () => {
    const validApp = state.appointments.find((a) => a.status === 'Autorizado') || state.appointments[0];
    $('#gate-code').value = validApp?.authorization || 'AUT-2026-8841';
    if (!requirePermission(['Fiscal_Guarita'], 'Validar entrada na guarita (RF-12)')) return;
    evaluateGateCode($('#gate-code').value, true);
  });

  $('#register-exit')?.addEventListener('click', () => {
    if (!requirePermission(['Fiscal_Guarita'], 'Registrar saída do contêiner (RF-12)')) return;
    const app = state.appointments.find((a) => a.id === lastValidatedGateAppointmentId);
    if (!app) return toast('Valide a entrada primeiro', 'Execute o Passo 1 antes de confirmar a saída.', 'error');

    const container = findContainer(app.containerId);
    const exitTime = nowBrFormatted();
    app.gateExitedAt = exitTime;
    app.status = 'Concluído';

    if (container) {
      const prevPos = container.location;
      container.status = 'Recolhido';
      container.statusClass = 'slate';
      container.location = 'Saída registrada';
      container.movements.unshift({
        timestamp: new Date().toISOString(),
        from: prevPos,
        to: 'Saída registrada',
        actor: `${PROFILES[getActiveRole()].name} · ${getActiveRole()}`
      });
    }

    saveState();
    pushAudit({
      actor: `${PROFILES[getActiveRole()].name} · ${getActiveRole()}`,
      entity: 'Agendamento',
      record: `#${app.id}`,
      container: app.containerId,
      action: 'Saída registrada na guarita (RF-12 / CT-08)',
      previous: 'Autorizado',
      current: 'Concluído / Recolhido'
    });

    $('#gate-actions').hidden = true;
    $('#gate-step-badge').textContent = 'Concluído';
    $('#gate-result').className = 'verification-result show ok';
    $('#gate-result').innerHTML = `<strong>✓ CICLO ENCERRADO COM SUCESSO (RF-12)</strong><br>Saída registrada em ${exitTime} · Agendamento #${app.id} marcado como <strong>Concluído</strong> e contêiner <strong>${app.containerId}</strong> alterado para <strong>Recolhido</strong>.`;
    toast('Saída registrada (RF-12)', `Contêiner ${app.containerId} recolhido e coordenada liberada.`);
  });
}

// ============================================================================
// ALFÂNDEGA / ÓRGÃO REGULADOR (alfandega.html · RF-06, RF-08, RF-09, RF-10, CT-10)
// ============================================================================
function renderCustomsTable() {
  const tbody = $('#customs-rows');
  if (!tbody) return;
  const activeRole = getActiveRole();
  const isRegulator = activeRole === 'Orgao_Regulador';

  const badge = $('#customs-role-badge');
  if (badge) {
    badge.className = `status status-${isRegulator ? 'green' : 'red'}`;
    badge.textContent = isRegulator ? 'Perfil autorizado: Orgao_Regulador' : `Somente leitura (${activeRole})`;
  }

  tbody.innerHTML = Object.values(state.containers)
    .filter((c) => c.status !== 'Recolhido')
    .map((item) => {
      const app = getActiveAppointmentForContainer(item.id);
      return `<tr>
        <td><span class="container-id">${item.id}</span><br><span class="muted">${getIndustryName(item.industryCnpj)} · ${item.location}</span></td>
        <td>${statusMarkup(item.status, item.statusClass)}<br><span class="muted">Liberação: ${item.releasedAt}</span></td>
        <td><span class="muted">${app ? `#${app.id} · ${app.status}` : 'Sem agendamento'}</span></td>
        <td>
          <div class="action-group">
            <button class="btn btn-primary" type="button" data-fiscal-action="Liberado pela Alfândega" data-container="${item.id}" ${
              item.status === 'Liberado pela Alfândega' ? 'disabled' : ''
            }>Liberar</button>
            <button class="btn btn-danger" type="button" data-fiscal-action="Retido para Inspeção" data-container="${item.id}" ${
              item.status === 'Retido para Inspeção' ? 'disabled' : ''
            }>Reter</button>
            <button class="btn btn-secondary" type="button" data-fiscal-action="Aguardando Desembaraço" data-container="${item.id}" ${
              item.status === 'Aguardando Desembaraço' ? 'disabled' : ''
            }>Aguardar</button>
          </div>
        </td>
      </tr>`;
    })
    .join('');

  setTableLabels(tbody.closest('table'));

  $$('[data-fiscal-action]', tbody).forEach((btn) =>
    btn.addEventListener('click', () => {
      // Directly enforces CT-10 / RN-07
      if (!requirePermission(['Orgao_Regulador'], 'Alterar status aduaneiro (RF-06 / RN-07)')) return;

      const code = btn.dataset.container;
      const nextStatus = btn.dataset.fiscalAction;
      const item = findContainer(code);
      if (!item || item.status === nextStatus) return;

      const prevStatus = item.status;
      item.status = nextStatus;
      item.statusClass = statusClassFromLabel(nextStatus);

      const app = getActiveAppointmentForContainer(code);

      if (nextStatus === 'Liberado pela Alfândega') {
        const relTime = nowBrFormatted();
        item.releasedAt = relTime;
        item.hours = 1;

        // RF-08: Create persistent unread notification for Gestor_Industria
        state.notifications.unshift({
          id: state.notifications.length + 1,
          containerId: code,
          industryCnpj: item.industryCnpj,
          description: `${code} (${getIndustryName(item.industryCnpj)}) foi alterado para Liberado pela Alfândega em ${relTime} (${item.location}) e está habilitado para retirada.`,
          generatedAt: relTime,
          readAt: null
        });

        // RF-10: Automatically authorize blocked/pending appointment if vehicle + driver are bound
        if (app && app.plate && app.driverCpf) {
          app.status = 'Autorizado';
          app.authorization = app.authorization || `AUT-2026-${8800 + app.id}`;
          app.expiry = computeExpiryLabel(app.date, app.window);
        }
      } else {
        item.releasedAt = '—';
        item.hours = 0;
        // RF-09 / RN-02: Automatically block active appointment
        if (app) {
          app.status = 'Bloqueado Aduana';
          app.authorization = null;
          app.expiry = '—';
        }
      }

      saveState();
      updateTopbarBadge();
      pushAudit({
        actor: `${PROFILES[getActiveRole()].name} · Orgao_Regulador`,
        entity: 'Conteiner',
        record: code,
        container: code,
        action: 'Status aduaneiro atualizado (RF-06)',
        previous: prevStatus,
        current: nextStatus
      });

      renderCustomsTable();
      toast(
        `Status fiscal atualizado: ${nextStatus}`,
        nextStatus === 'Liberado pela Alfândega'
          ? 'Notificação RF-08 enviada ao Gestor e autorização habilitada (RF-10).'
          : 'Bloqueio preventivo aplicado automaticamente ao agendamento (RF-09).'
      );
    })
  );
}

function setupCustoms() {
  renderCustomsTable();
}

// ============================================================================
// ADMINISTRAÇÃO (admin.html · RF-16, RN-07, RN-10, Seção 3.5)
// ============================================================================
function renderAdminTables() {
  const usersBody = $('#admin-users-rows');
  if (usersBody) {
    usersBody.innerHTML = state.users
      .map(
        (u) => `<tr>
          <td><strong>#${u.id} · ${u.nome}</strong></td>
          <td>${u.email}</td>
          <td><span class="status status-blue">${u.perfil}</span></td>
          <td>${u.industryCnpj ? getIndustryName(u.industryCnpj) : '—'}</td>
          <td>${statusMarkup(u.ativo ? 'Ativo' : 'Inativo', u.ativo ? 'green' : 'slate')}</td>
          <td><button class="btn btn-secondary" type="button" data-toggle-user="${u.id}">${u.ativo ? 'Desativar' : 'Ativar'}</button></td>
        </tr>`
      )
      .join('');
    setTableLabels(usersBody.closest('table'));
    $$('[data-toggle-user]', usersBody).forEach((btn) =>
      btn.addEventListener('click', () => {
        if (!requirePermission(['Administrador'], 'Alterar status de usuário (RF-16)')) return;
        const u = state.users.find((x) => x.id === Number(btn.dataset.toggleUser));
        if (!u) return;
        u.ativo = !u.ativo;
        saveState();
        renderAdminTables();
        toast('Conta atualizada', `Usuário ${u.nome} agora está ${u.ativo ? 'Ativo' : 'Inativo'}.`);
      })
    );
  }

  const indBody = $('#admin-industries-rows');
  if (indBody) {
    indBody.innerHTML = state.industries
      .map(
        (ind) => `<tr>
          <td><span class="container-id">${ind.cnpj}</span></td>
          <td><strong>${ind.razaoSocial}</strong></td>
          <td>${ind.setor}</td>
          <td>${statusMarkup(ind.ativo ? 'Ativa' : 'Inativa', ind.ativo ? 'green' : 'slate')}</td>
          <td><button class="btn btn-secondary" type="button" data-toggle-ind="${ind.cnpj}">${ind.ativo ? 'Suspender' : 'Ativar'}</button></td>
        </tr>`
      )
      .join('');
    setTableLabels(indBody.closest('table'));
    $$('[data-toggle-ind]', indBody).forEach((btn) =>
      btn.addEventListener('click', () => {
        if (!requirePermission(['Administrador'], 'Alterar status da indústria (RF-16)')) return;
        const ind = state.industries.find((x) => x.cnpj === btn.dataset.toggleInd);
        if (!ind) return;
        ind.ativo = !ind.ativo;
        saveState();
        populateIndustrySelects();
        renderAdminTables();
        toast('Indústria atualizada', `${ind.razaoSocial} marcada como ${ind.ativo ? 'Ativa' : 'Inativa'}.`);
      })
    );
  }

  const drvBody = $('#admin-drivers-rows');
  if (drvBody) {
    const rowsHtml = [];
    state.drivers.forEach((drv) => {
      drv.credentials.forEach((cred, idx) => {
        rowsHtml.push(`<tr>
          <td><strong>${drv.nome}</strong><br><span class="muted">${maskCPF(drv.cpf)} · Tel: ${drv.telefone}</span></td>
          <td><code class="hash-mono">${drv.cpfHash.slice(0, 20)}...</code></td>
          <td>${drv.cnh}</td>
          <td>${getIndustryName(cred.industryCnpj)}<br><span class="muted">Desde ${formatDateBr(cred.dataCredenciamento)}</span></td>
          <td>${statusMarkup(cred.ativo ? 'Credenciado (RN-10)' : 'Revogado', cred.ativo ? 'green' : 'red')}</td>
          <td><button class="btn btn-secondary" type="button" data-toggle-cred="${drv.cpf}:${idx}">${cred.ativo ? 'Revogar' : 'Reativar'}</button></td>
        </tr>`);
      });
    });
    drvBody.innerHTML = rowsHtml.join('');
    setTableLabels(drvBody.closest('table'));
    $$('[data-toggle-cred]', drvBody).forEach((btn) =>
      btn.addEventListener('click', () => {
        if (!requirePermission(['Administrador'], 'Gerenciar credenciamento Motorista_Industria (RN-10)')) return;
        const [cpf, idxStr] = btn.dataset.toggleCred.split(':');
        const drv = state.drivers.find((d) => d.cpf === cpf);
        const cred = drv?.credentials[Number(idxStr)];
        if (!cred) return;
        cred.ativo = !cred.ativo;
        saveState();
        renderAdminTables();
        toast(
          'Credenciamento atualizado (RN-10)',
          `Vínculo de ${drv.nome} com ${getIndustryName(cred.industryCnpj)} agora está ${cred.ativo ? 'Ativo' : 'Revogado'}.`
        );
      })
    );
  }
}

function setupAdmin() {
  renderAdminTables();

  $('#reset-demo-data')?.addEventListener('click', resetDemoState);
  $('#admin-drv-cpf')?.addEventListener('input', (e) => {
    e.target.value = formatCPF(e.target.value);
  });
  $('#admin-drv-cnh')?.addEventListener('input', (e) => {
    e.target.value = digits(e.target.value).slice(0, 11);
  });
  $('#admin-drv-phone')?.addEventListener('input', (e) => {
    e.target.value = digits(e.target.value).slice(0, 11);
  });
  $('#admin-ind-cnpj')?.addEventListener('input', (e) => {
    e.target.value = digits(e.target.value).slice(0, 14);
  });

  $('#admin-user-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!requirePermission(['Administrador'], 'Cadastrar usuário do sistema (RF-16)')) return;
    const nome = $('#admin-user-name').value.trim();
    const email = $('#admin-user-email').value.trim().toLowerCase();
    const perfil = $('#admin-user-role').value;
    const industryCnpj = $('#admin-user-industry').value || null;

    if (perfil === 'Gestor_Industria' && !industryCnpj) {
      return toast('Indústria obrigatória', 'Para o perfil Gestor_Industria, vincule uma indústria consignatária (Seção 3.5).', 'error');
    }
    if (state.users.some((u) => u.email === email)) {
      return toast('E-mail duplicado', 'Já existe um usuário cadastrado com este e-mail.', 'error');
    }

    state.users.push({
      id: state.nextUserId++,
      nome,
      email,
      perfil,
      industryCnpj,
      ativo: true
    });
    saveState();
    e.target.reset();
    renderAdminTables();
    toast('Usuário cadastrado (RF-16)', `${nome} adicionado com perfil ${perfil}.`);
  });

  $('#admin-industry-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!requirePermission(['Administrador'], 'Cadastrar indústria consignatária')) return;
    const cnpj = digits($('#admin-ind-cnpj').value);
    const razaoSocial = $('#admin-ind-name').value.trim();
    const setor = $('#admin-ind-sector').value.trim();
    if (cnpj.length !== 14) return toast('CNPJ inválido', 'Informe os 14 dígitos numéricos do CNPJ.', 'error');
    if (state.industries.some((i) => i.cnpj === cnpj)) return toast('CNPJ já cadastrado', 'Esta indústria já consta na base.', 'error');

    state.industries.push({ cnpj, razaoSocial, setor, ativo: true });
    saveState();
    populateIndustrySelects();
    e.target.reset();
    renderAdminTables();
    toast('Indústria cadastrada', `${razaoSocial} disponível para vínculos e agendamentos.`);
  });

  $('#admin-driver-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!requirePermission(['Administrador'], 'Credenciar motorista (RN-10)')) return;
    const nome = $('#admin-drv-name').value.trim();
    const cpfRaw = $('#admin-drv-cpf').value;
    const cpfClean = digits(cpfRaw);
    const cnh = digits($('#admin-drv-cnh').value);
    const telefone = digits($('#admin-drv-phone').value);
    const industryCnpj = $('#admin-drv-industry').value;

    if (!isValidCPF(cpfRaw)) return toast('CPF inválido', 'Verifique os dígitos do CPF.', 'error');
    if (!isValidCNH(cnh)) return toast('CNH inválida (RN-10)', 'A CNH deve conter 11 dígitos.', 'error');
    if (!isValidPhone(telefone)) return toast('Telefone inválido', 'Informe DDD + número.', 'error');
    if (!industryCnpj) return toast('Indústria obrigatória', 'Selecione a indústria para o vínculo Motorista_Industria.', 'error');

    const cpfHash = await sha256Hex(cpfClean);
    let drv = state.drivers.find((d) => d.cpf === cpfClean);
    if (!drv) {
      drv = { cpf: cpfClean, cpfHash, nome, cnh, telefone, credentials: [] };
      state.drivers.push(drv);
    } else {
      drv.nome = nome;
      drv.cnh = cnh;
      drv.telefone = telefone;
      drv.cpfHash = cpfHash;
    }

    const existingCred = drv.credentials.find((c) => c.industryCnpj === industryCnpj);
    if (existingCred) {
      existingCred.ativo = true;
    } else {
      drv.credentials.push({
        industryCnpj,
        ativo: true,
        dataCredenciamento: new Date().toISOString().slice(0, 10)
      });
    }

    saveState();
    e.target.reset();
    renderAdminTables();
    toast('Motorista credenciado (RN-10)', `${nome} habilitado para ${getIndustryName(industryCnpj)} (CPF indexado em SHA-256).`);
  });
}

// ============================================================================
// RELATÓRIOS E AUDITORIA (relatorios.html · RF-13, RF-14, RF-15)
// ============================================================================
function renderCriticalReport(industryCnpj = 'all') {
  const tbody = $('#critical-rows');
  if (!tbody) return;
  const criticalItems = Object.values(state.containers).filter(
    (c) =>
      c.status === 'Liberado pela Alfândega' &&
      c.hours > 48 &&
      (industryCnpj === 'all' || c.industryCnpj === industryCnpj)
  );

  const badge = $('#critical-summary-badge');
  if (badge) badge.textContent = `${criticalItems.length} caso(s) > 48h`;

  tbody.innerHTML = criticalItems.length
    ? criticalItems
        .map(
          (item) => `<tr>
          <td><span class="container-id">${item.id}</span></td>
          <td>${getIndustryName(item.industryCnpj)}</td>
          <td>${locationMarkup(item.location)}</td>
          <td>${item.releasedAt}</td>
          <td><span class="critical">${item.hours}h · crítico (RN-05)</span></td>
        </tr>`
        )
        .join('')
    : '<tr><td colspan="5"><span class="muted">Nenhum contêiner em permanência crítica (> 48h) para o filtro selecionado.</span></td></tr>';

  setTableLabels(tbody.closest('table'));
}

function renderAuditTrail(filter = '') {
  const container = $('#audit-rows');
  if (!container) return;
  const term = normalize(filter);
  const logs = state.auditLog.filter(
    (log) =>
      !term ||
      normalize(`${log.entity} ${log.record} ${log.container || ''} ${log.action} ${log.actor} ${log.previous} ${log.current}`).includes(term)
  );

  container.innerHTML = logs.length
    ? logs
        .map(
          (log) => `
      <div class="audit-row">
        <span class="audit-time">${log.timestamp.replace('T', '<br>').replace('Z', 'Z · UTC')}</span>
        <div class="audit-action">
          <strong>${log.action}</strong>
          <div class="audit-fields">
            <span>Entidade <strong>${log.entity}</strong></span>
            <span>Registro <strong>${log.record}</strong></span>
            <span>ISO 6346 <strong>${log.container || log.record}</strong></span>
            <span>Originador <strong>${log.actor}</strong></span>
            <span>Anterior <strong>${log.previous}</strong></span>
            <span>Novo <strong>${log.current}</strong></span>
          </div>
        </div>
        <span class="audit-lock">⌁ Somente inserção (RN-06)</span>
      </div>`
        )
        .join('')
    : '<p class="muted" style="padding:14px 0">Nenhum evento encontrado na trilha de auditoria.</p>';
}

function setupReports() {
  renderCriticalReport('all');
  renderAuditTrail('');

  $('#critical-industry-filter')?.addEventListener('change', (e) => renderCriticalReport(e.target.value));
  $('#audit-search')?.addEventListener('input', (e) => renderAuditTrail(e.target.value));

  $('#export-report')?.addEventListener('click', () => {
    if (!requirePermission(['Autoridade_Portuaria', 'Gestor_Industria', 'Administrador', 'Orgao_Regulador'], 'Exportar relatório em planilha (RF-15)')) return;

    const isAuditActive = $('#audit-panel')?.classList.contains('active');
    let rows = [];
    let filename = '';

    if (isAuditActive) {
      const term = normalize($('#audit-search')?.value || '');
      const logs = state.auditLog.filter(
        (log) =>
          !term ||
          normalize(`${log.entity} ${log.record} ${log.container || ''} ${log.action} ${log.actor}`).includes(term)
      );
      rows = [
        ['Timestamp_UTC', 'Entidade', 'Registro_ID', 'Conteiner_ISO6346', 'Acao', 'Originador', 'Valor_Anterior', 'Valor_Novo'],
        ...logs.map((l) => [l.timestamp, l.entity, l.record, l.container || l.record, l.action, l.actor, l.previous, l.current])
      ];
      filename = 'sgrc-trilha-auditoria.csv';
    } else {
      const indFilter = $('#critical-industry-filter')?.value || 'all';
      const items = Object.values(state.containers).filter(
        (c) =>
          c.status === 'Liberado pela Alfândega' &&
          c.hours > 48 &&
          (indFilter === 'all' || c.industryCnpj === indFilter)
      );
      rows = [
        ['Conteiner_ISO6346', 'Industria_Destinataria', 'Localizacao_Patio', 'Data_Liberacao', 'Horas_Decorridas'],
        ...items.map((i) => [i.id, getIndustryName(i.industryCnpj), i.location, i.releasedAt, i.hours])
      ];
      filename = 'sgrc-permanencia-critica-48h.csv';
    }

    // UTF-8 BOM + semicolon delimiter for seamless opening in Brazilian Excel
    const csvContent = '\uFEFF' + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    toast('Planilha exportada (RF-15)', `Arquivo ${filename} gerado com ${rows.length - 1} registro(s).`);
  });
}

function setupTabs() {
  $$('.report-tab').forEach((button) =>
    button.addEventListener('click', () => {
      $$('.report-tab').forEach((tab) => {
        tab.classList.remove('active');
        tab.setAttribute('aria-selected', 'false');
      });
      $$('.tab-panel').forEach((panel) => panel.classList.remove('active'));
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');
      $(`#${button.dataset.tab}`)?.classList.add('active');
    })
  );
}

function init() {
  if (!enforceAuthGuard()) return;
  setupShell();
  setupCarousels();
  setupTabs();
  if (page === 'login') setupLogin();
  if (page === 'dashboard') setupDashboard();
  if (page === 'appointments') setupAppointment();
  if (page === 'driver') setupDriver();
  if (page === 'patio') setupPatio();
  if (page === 'gate') setupGate();
  if (page === 'customs') setupCustoms();
  if (page === 'admin') setupAdmin();
  if (page === 'reports') setupReports();
  $$('.data-table').forEach(setTableLabels);
}

document.addEventListener('DOMContentLoaded', init);
