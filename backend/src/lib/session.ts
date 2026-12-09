import { randomBytes } from 'node:crypto';
import type { Request, Response } from 'express';
import { env } from '../config.js';
import { db } from '../db/connection.js';

export interface AdminSession {
  id: string;
  email: string;
  name: string;
}

export function parseCookies(header: string | undefined): Record<string, string> {
  if (!header) return {};
  const cookies: Record<string, string> = {};

  for (const part of header.split(';')) {
    const separator = part.indexOf('=');
    if (separator === -1) continue;
    const key = part.slice(0, separator).trim();
    const value = part.slice(separator + 1).trim();
    if (!key) continue;
    try {
      cookies[key] = decodeURIComponent(value);
    } catch {
      cookies[key] = value;
    }
  }

  return cookies;
}

export function getSessionToken(req: Request): string | null {
  const cookies = parseCookies(req.headers.cookie);
  return cookies[env.session.cookieName] ?? null;
}

export function createSession(adminId: string): string {
  const token = randomBytes(32).toString('hex');
  const now = Date.now();

  db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(now);
  db.prepare('INSERT INTO sessions (id, admin_id, expires_at, created_at) VALUES (?, ?, ?, ?)').run(
    token,
    adminId,
    now + env.session.ttlMs,
    new Date(now).toISOString(),
  );

  return token;
}

export function getSession(token: string): AdminSession | null {
  const row = db
    .prepare(
      `SELECT a.id AS id, a.email AS email, a.name AS name, s.expires_at AS expires_at
       FROM sessions s
       JOIN admin_users a ON a.id = s.admin_id
       WHERE s.id = ?`,
    )
    .get(token);

  if (!row) return null;

  const expiresAt = Number(row.expires_at ?? 0);
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
    db.prepare('DELETE FROM sessions WHERE id = ?').run(token);
    return null;
  }

  return {
    id: String(row.id ?? ''),
    email: String(row.email ?? ''),
    name: String(row.name ?? ''),
  };
}

export function deleteSession(token: string): void {
  db.prepare('DELETE FROM sessions WHERE id = ?').run(token);
}

export function setSessionCookie(res: Response, token: string): void {
  res.cookie(env.session.cookieName, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.session.secure,
    path: '/',
    maxAge: env.session.ttlMs,
  });
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(env.session.cookieName, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.session.secure,
    path: '/',
  });
}
