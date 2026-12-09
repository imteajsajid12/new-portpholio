import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import type { ContactMessage } from '../types.js';

const currentDir = dirname(fileURLToPath(import.meta.url));
const dataDir = resolve(currentDir, '../../data');
const storeFile = resolve(dataDir, 'contact-messages.json');

let writeChain: Promise<void> = Promise.resolve();

async function readMessages(): Promise<ContactMessage[]> {
  try {
    const raw = await readFile(storeFile, 'utf-8');
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as ContactMessage[]) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

export async function saveContactMessage(
  input: Pick<ContactMessage, 'name' | 'email' | 'subject' | 'message'>,
): Promise<ContactMessage> {
  const message: ContactMessage = {
    id: randomUUID(),
    ...input,
    createdAt: new Date().toISOString(),
  };

  writeChain = writeChain.then(async () => {
    await mkdir(dataDir, { recursive: true });
    const messages = await readMessages();
    messages.push(message);
    await writeFile(storeFile, JSON.stringify(messages, null, 2), 'utf-8');
  });

  await writeChain;
  return message;
}

export async function countMessages(): Promise<number> {
  const messages = await readMessages();
  return messages.length;
}
