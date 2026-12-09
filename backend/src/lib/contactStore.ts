import { randomUUID } from 'node:crypto';
import { db } from '../db/connection.js';
import type { ContactMessage } from '../types.js';

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function mapMessage(row: Record<string, unknown>): ContactMessage {
  return {
    id: String(row.id ?? ''),
    name: String(row.name ?? ''),
    email: String(row.email ?? ''),
    subject: String(row.subject ?? ''),
    message: String(row.message ?? ''),
    createdAt: String(row.created_at ?? ''),
  };
}

export function saveContactMessage(input: ContactInput): ContactMessage {
  const message: ContactMessage = {
    id: randomUUID(),
    ...input,
    createdAt: new Date().toISOString(),
  };

  db.prepare(
    `INSERT INTO contact_messages (id, name, email, subject, message, created_at, is_read)
     VALUES (?, ?, ?, ?, ?, ?, 0)`,
  ).run(message.id, message.name, message.email, message.subject, message.message, message.createdAt);

  return message;
}

export function countMessages(): number {
  const row = db.prepare('SELECT COUNT(*) AS count FROM contact_messages').get();
  return Number(row?.count ?? 0);
}

export function countUnreadMessages(): number {
  const row = db.prepare('SELECT COUNT(*) AS count FROM contact_messages WHERE is_read = 0').get();
  return Number(row?.count ?? 0);
}

export interface AdminMessage extends ContactMessage {
  read: boolean;
}

export function listMessages(limit?: number): AdminMessage[] {
  const base = `SELECT * FROM contact_messages ORDER BY created_at DESC`;
  const rows =
    typeof limit === 'number' && limit > 0
      ? db.prepare(`${base} LIMIT ?`).all(limit)
      : db.prepare(base).all();

  return rows.map((row) => ({
    ...mapMessage(row),
    read: Number(row.is_read ?? 0) !== 0,
  }));
}

export function setMessageRead(id: string, read: boolean): boolean {
  const result = db
    .prepare('UPDATE contact_messages SET is_read = ? WHERE id = ?')
    .run(read ? 1 : 0, id);
  return Number(result.changes) > 0;
}

export function deleteMessage(id: string): boolean {
  const result = db.prepare('DELETE FROM contact_messages WHERE id = ?').run(id);
  return Number(result.changes) > 0;
}

export interface DailyMessageCount {
  date: string;
  count: number;
}

export function messageActivity(days = 7): DailyMessageCount[] {
  const total = Math.max(1, Math.min(31, Math.floor(days)));
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - (total - 1));

  const rows = db
    .prepare(
      `SELECT substr(created_at, 1, 10) AS day, COUNT(*) AS count
       FROM contact_messages
       WHERE created_at >= ?
       GROUP BY day`,
    )
    .all(start.toISOString()) as { day?: unknown; count?: unknown }[];

  const counts = new Map(rows.map((row) => [String(row.day ?? ''), Number(row.count ?? 0)]));

  return Array.from({ length: total }, (_, index) => {
    const day = new Date(start);
    day.setUTCDate(start.getUTCDate() + index);
    const key = day.toISOString().slice(0, 10);
    return { date: key, count: counts.get(key) ?? 0 };
  });
}
