import type { Request, Response } from 'express';
import type { ZodError, ZodTypeAny } from 'zod';
import { db } from '../db/connection.js';
import {
  collectionDefs,
  countFeaturedProjects,
  countSkillsByCategory,
  createItem,
  deleteItem,
  getGithub,
  getItem,
  getProfile,
  listItems,
  updateGithub,
  updateItem,
  updateProfile,
  type CollectionName,
} from '../db/repositories.js';
import {
  countMessages,
  countUnreadMessages,
  deleteMessage,
  listMessages,
  messageActivity,
  setMessageRead,
} from '../lib/contactStore.js';
import { MAX_UPLOAD_BYTES, removeUpload, saveImage } from '../lib/uploads.js';
import { verifyPassword } from '../lib/password.js';
import {
  clearSessionCookie,
  createSession,
  deleteSession,
  getSessionToken,
  setSessionCookie,
} from '../lib/session.js';
import {
  blogSchema,
  educationSchema,
  experienceSchema,
  githubSchema,
  loginSchema,
  messageReadSchema,
  profileSchema,
  projectSchema,
  repoSchema,
  skillGroupSchema,
  skillSchema,
} from '../validators/admin.schema.js';

function validationError(res: Response, error: ZodError): void {
  res.status(422).json({
    error: 'Validation failed',
    issues: error.issues.map((issue) => ({
      field: issue.path.join('.') || '_form',
      message: issue.message,
    })),
  });
}

export function login(req: Request, res: Response): void {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    validationError(res, parsed.error);
    return;
  }

  const row = db
    .prepare('SELECT * FROM admin_users WHERE email = ?')
    .get(parsed.data.email.toLowerCase());

  const passwordOk =
    row !== undefined &&
    verifyPassword(
      parsed.data.password,
      String(row.password_salt ?? ''),
      String(row.password_hash ?? ''),
    );

  if (!row || !passwordOk) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const adminId = String(row.id ?? '');
  const token = createSession(adminId);
  setSessionCookie(res, token);

  res.json({
    data: { id: adminId, email: String(row.email ?? ''), name: String(row.name ?? '') },
  });
}

export function logout(req: Request, res: Response): void {
  const token = getSessionToken(req);
  if (token) deleteSession(token);
  clearSessionCookie(res);
  res.json({ data: { ok: true } });
}

export function me(_req: Request, res: Response): void {
  res.json({ data: res.locals.admin });
}

export function adminStats(_req: Request, res: Response): void {
  res.json({
    data: {
      projects: Number(
        db.prepare('SELECT COUNT(*) AS count FROM projects').get()?.count ?? 0,
      ),
      skills: Number(db.prepare('SELECT COUNT(*) AS count FROM skills').get()?.count ?? 0),
      skillGroups: Number(
        db.prepare('SELECT COUNT(*) AS count FROM skill_groups').get()?.count ?? 0,
      ),
      experience: Number(
        db.prepare('SELECT COUNT(*) AS count FROM experience').get()?.count ?? 0,
      ),
      education: Number(
        db.prepare('SELECT COUNT(*) AS count FROM education').get()?.count ?? 0,
      ),
      blog: Number(db.prepare('SELECT COUNT(*) AS count FROM blog_posts').get()?.count ?? 0),
      repos: Number(db.prepare('SELECT COUNT(*) AS count FROM repos').get()?.count ?? 0),
      featuredProjects: countFeaturedProjects(),
      skillsByCategory: countSkillsByCategory(),
      messages: countMessages(),
      unreadMessages: countUnreadMessages(),
      messagesByDay: messageActivity(7),
      recentMessages: listMessages(5),
    },
  });
}

export function getAdminProfile(_req: Request, res: Response): void {
  res.json({ data: getProfile() });
}

export function saveProfile(req: Request, res: Response): void {
  const parsed = profileSchema.safeParse(req.body);
  if (!parsed.success) {
    validationError(res, parsed.error);
    return;
  }

  const previous = getProfile();
  const updated = updateProfile(parsed.data);
  if (previous.avatarUrl !== updated.avatarUrl) {
    removeUpload(previous.avatarUrl);
  }

  res.json({ data: updated });
}

export function uploadImage(req: Request, res: Response): void {
  const body: unknown = req.body;
  if (!Buffer.isBuffer(body) || body.length === 0) {
    res.status(400).json({
      error: 'No image received. Upload raw image bytes with an image content type.',
    });
    return;
  }
  if (body.length > MAX_UPLOAD_BYTES) {
    res.status(413).json({ error: 'Image is too large. Maximum size is 5 MB.' });
    return;
  }

  const contentType = req.headers['content-type'];
  const mime = (typeof contentType === 'string' ? contentType : '').split(';')[0]?.trim() ?? '';
  const url = saveImage(body, mime);

  if (!url) {
    res.status(415).json({
      error: 'Unsupported image. Please use a PNG, JPEG, WebP or GIF file.',
    });
    return;
  }

  res.status(201).json({ data: { url } });
}

export function getAdminGithub(_req: Request, res: Response): void {
  res.json({ data: getGithub() });
}

export function saveGithub(req: Request, res: Response): void {
  const parsed = githubSchema.safeParse(req.body);
  if (!parsed.success) {
    validationError(res, parsed.error);
    return;
  }
  res.json({ data: updateGithub(parsed.data) });
}

interface CollectionHandlers {
  list: (req: Request, res: Response) => void;
  create: (req: Request, res: Response) => void;
  update: (req: Request, res: Response) => void;
  remove: (req: Request, res: Response) => void;
}

export function makeCollectionHandlers(
  name: CollectionName,
  schema: ZodTypeAny,
): CollectionHandlers {
  const def = collectionDefs[name];

  return {
    list(_req, res) {
      res.json({ data: listItems(name) });
    },

    create(req, res) {
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        validationError(res, parsed.error);
        return;
      }

      const item = parsed.data as Record<string, unknown>;
      const id = String(item[def.idKey] ?? '');
      if (!id) {
        res.status(422).json({ error: `Missing ${def.idKey}` });
        return;
      }
      if (getItem(name, id)) {
        res.status(409).json({ error: `A record with ${def.idKey} "${id}" already exists` });
        return;
      }

      res.status(201).json({ data: createItem(name, item) });
    },

    update(req, res) {
      const id = String(req.params.id ?? '');
      const existing = id ? getItem(name, id) : null;
      if (!existing) {
        res.status(404).json({ error: 'Record not found' });
        return;
      }

      const body = {
        ...(req.body as Record<string, unknown>),
        [def.idKey]: (existing as Record<string, unknown>)[def.idKey],
      };
      const parsed = schema.safeParse(body);
      if (!parsed.success) {
        validationError(res, parsed.error);
        return;
      }

      res.json({ data: updateItem(name, id, parsed.data as Record<string, unknown>) });
    },

    remove(req, res) {
      const id = String(req.params.id ?? '');
      if (!id || !deleteItem(name, id)) {
        res.status(404).json({ error: 'Record not found' });
        return;
      }
      res.json({ data: { id }, message: 'Deleted' });
    },
  };
}

export function adminMessages(_req: Request, res: Response): void {
  res.json({ data: listMessages() });
}

export function markMessageRead(req: Request, res: Response): void {
  const id = String(req.params.id ?? '');
  const parsed = messageReadSchema.safeParse(req.body);
  if (!parsed.success) {
    validationError(res, parsed.error);
    return;
  }
  if (!setMessageRead(id, parsed.data.read)) {
    res.status(404).json({ error: 'Message not found' });
    return;
  }
  res.json({ data: { id, read: parsed.data.read } });
}

export function removeMessage(req: Request, res: Response): void {
  const id = String(req.params.id ?? '');
  if (!id || !deleteMessage(id)) {
    res.status(404).json({ error: 'Message not found' });
    return;
  }
  res.json({ data: { id }, message: 'Deleted' });
}

export const collectionSchemas = {
  projects: projectSchema,
  skills: skillSchema,
  'skill-groups': skillGroupSchema,
  experience: experienceSchema,
  education: educationSchema,
  blog: blogSchema,
  repos: repoSchema,
};
