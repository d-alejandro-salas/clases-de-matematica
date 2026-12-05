// lib/material/teacher-mode.js
export const TEACHER_KEY = 'math_teacher_mode';
export const LAYOUT_PREFIX = 'math_layout_';
export const TEACHER_EVENT = 'math-teacher-changed';

/** Token dinámico: "daniel" + minuto del reloj (ej. "daniel07" o "daniel7"). */
export function isValidTeacherToken(raw) {
  const clean = String(raw ?? '').trim().toLowerCase().replace(/\s+/g, '');
  if (!clean.startsWith('daniel')) return false;
  const suffix = clean.slice('daniel'.length);
  if (!/^\d{1,2}$/.test(suffix)) return false;
  const mins = new Date().getMinutes();
  const prev = (mins + 59) % 60;
  const n = Number(suffix);
  return n === mins || n === prev;
}

export function isTeacherMode() {
  try {
    return typeof window !== 'undefined' && localStorage.getItem(TEACHER_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setTeacherMode(enabled) {
  try {
    if (enabled) localStorage.setItem(TEACHER_KEY, 'true');
    else localStorage.removeItem(TEACHER_KEY);
    window.dispatchEvent(new CustomEvent(TEACHER_EVENT));
  } catch {}
}

export function resetTeacherLayouts() {
  try {
    const toRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(LAYOUT_PREFIX)) toRemove.push(k);
    }
    toRemove.forEach((k) => localStorage.removeItem(k));
    window.dispatchEvent(new CustomEvent(TEACHER_EVENT));
  } catch {}
}