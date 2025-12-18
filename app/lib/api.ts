'use client'
const API_URL = 'http://localhost:3001';

/* 
   FETCH HELPERS
 */

async function apiGet<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
   
  });

  if (!res.ok) {
    throw new Error(`GET ${endpoint} failed`);
  }

  return res.json();
}

async function apiPost<T, U>(endpoint: string, body: T): Promise<U> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    
  });

  if (!res.ok) {
    throw new Error(`POST ${endpoint} failed`);
  }

  return res.json();
}

async function apiPatch<U>(endpoint: string): Promise<U> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: 'PATCH',
    
  });

  if (!res.ok) {
    throw new Error(`PATCH ${endpoint} failed`);
  }

  return res.json();
}

/* 
   USERS
*/

export function getUsers() {
  return apiGet<any[]>('/users');
}

/* 
   ABSENCES
 */

export function getAbsences() {
  return apiGet<any[]>('/absences');
}

export function createAbsence(data: {
  userId: number;
  dateDebut: string;
  dateFin: string;
  motif: string;
}) {
  return apiPost<typeof data, any>('/absences', data);
}

export function validateAbsence(id: number) {
  return apiPatch(`/absences/${id}/validate`);
}

export function rejectAbsence(id: number) {
  return apiPatch(`/absences/${id}/reject`);
}

/* 
   CONGÉS
 */

export function getConges() {
  return apiGet<any[]>('/conges');
}

export function createConge(data: {
  userId: number;
  dateDebut: string;
  dateFin: string;
  motif: string;
}) {
  return apiPost<typeof data, any>('/conges', data);
}

export function validateConge(id: number) {
  return apiPatch(`/conges/${id}/validate`);
}

export function rejectConge(id: number) {
  return apiPatch(`/conges/${id}/reject`);
}

