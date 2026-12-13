import type { Request, Response } from 'express';
import type { ZodError, ZodTypeAny } from 'zod';
import {
  collectionDefs,
  countFeaturedProjects,
  countRows,
  countSkillsByCategory,
  createItem,
  deleteItem,
  findAdminByEmail,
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
  certificationSchema,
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

export async function login(req: Request, res: Response): Promise<void> {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    validationError(res, parsed.error);
    return;
  }

  const admin = await findAdminByEmail(parsed.data.email.toLowerCase());

  const passwordOk =
    admin !== null &&
    verifyPassword(parsed.data.password, admin.passwordSalt, admin.passwordHash);

  if (!admin || !passwordOk) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const token = await createSession(admin.id);
  setSessionCookie(res, token);

  res.json({
    data: { id: admin.id, email: admin.email, name: admin.name },
  });
}

export async function logout(req: Request, res: Response): Promise<void> {
  const token = getSessionToken(req);
  if (token) await deleteSession(token);
  clearSessionCookie(res);
  res.json({ data: { ok: true } });
}

export function me(_req: Request, res: Response): void {
  res.json({ data: res.locals.admin });
}

export async function adminStats(_req: Request, res: Response): Promise<void> {
  const [
    projects,
    skills,
    skillGroups,
    experience,
    education,
    certifications,
    blog,
    repos,
    featuredProjects,
    skillsByCategory,
    messages,
    unreadMessages,
    messagesByDay,
    recentMessages,
  ] = await Promise.all([
    countRows('projects'),
    countRows('skills'),
    countRows('skill_groups'),
    countRows('experience'),
    countRows('education'),
    countRows('certifications'),
    countRows('blog_posts'),
    countRows('repos'),
    countFeaturedProjects(),
    countSkillsByCategory(),
    countMessages(),
    countUnreadMessages(),
    messageActivity(7),
    listMessages(5),
  ]);

  res.json({
    data: {
      projects,
      skills,
      skillGroups,
      experience,
      education,
      certifications,
      blog,
      repos,
      featuredProjects,
      skillsByCategory,
      messages,
      unreadMessages,
      messagesByDay,
      recentMessages,
    },
  });
}

export async function getAdminProfile(_req: Request, res: Response): Promise<void> {
  res.json({ data: await getProfile() });
}

export async function saveProfile(req: Request, res: Response): Promise<void> {
  const parsed = profileSchema.safeParse(req.body);
  if (!parsed.success) {
    validationError(res, parsed.error);
    return;
  }

  const previous = await getProfile();
  const updated = await updateProfile(parsed.data);
  if (previous.avatarUrl !== updated.avatarUrl) {
    await removeUpload(previous.avatarUrl);
  }

  res.json({ data: updated });
}

export async function uploadImage(req: Request, res: Response): Promise<void> {
  const body: unknown = req.body;
  if (!Buffer.isBuffer(body) || body.length === 0) {
    res.status(400).json({
      error: 'No image received. Upload raw image bytes with an image content type.',
    });
    return;
  }
  if (body.length > MAX_UPLOAD_BYTES) {
    res.status(413).json({ error: 'Image is too large. Maximum size is 4 MB.' });
    return;
  }

  const contentType = req.headers['content-type'];
  const mime = (typeof contentType === 'string' ? contentType : '').split(';')[0]?.trim() ?? '';
  const url = await saveImage(body, mime);

  if (!url) {
    res.status(415).json({
      error: 'Unsupported image. Please use a PNG, JPEG, WebP or GIF file.',
    });
    return;
  }

  res.status(201).json({ data: { url } });
}

export async function getAdminGithub(_req: Request, res: Response): Promise<void> {
  res.json({ data: await getGithub() });
}

export async function saveGithub(req: Request, res: Response): Promise<void> {
  const parsed = githubSchema.safeParse(req.body);
  if (!parsed.success) {
    validationError(res, parsed.error);
    return;
  }
  res.json({ data: await updateGithub(parsed.data) });
}

interface CollectionHandlers {
  list: (req: Request, res: Response) => Promise<void>;
  create: (req: Request, res: Response) => Promise<void>;
  update: (req: Request, res: Response) => Promise<void>;
  remove: (req: Request, res: Response) => Promise<void>;
}

export function makeCollectionHandlers(
  name: CollectionName,
  schema: ZodTypeAny,
): CollectionHandlers {
  const def = collectionDefs[name];

  return {
    async list(_req, res) {
      res.json({ data: await listItems(name) });
    },

    async create(req, res) {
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
      if (await getItem(name, id)) {
        res.status(409).json({ error: `A record with ${def.idKey} "${id}" already exists` });
        return;
      }

      res.status(201).json({ data: await createItem(name, item) });
    },

    async update(req, res) {
      const id = String(req.params.id ?? '');
      const existing = id ? await getItem(name, id) : null;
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

      res.json({ data: await updateItem(name, id, parsed.data as Record<string, unknown>) });
    },

    async remove(req, res) {
      const id = String(req.params.id ?? '');
      if (!id || !(await deleteItem(name, id))) {
        res.status(404).json({ error: 'Record not found' });
        return;
      }
      res.json({ data: { id }, message: 'Deleted' });
    },
  };
}

export async function adminMessages(_req: Request, res: Response): Promise<void> {
  res.json({ data: await listMessages() });
}

export async function markMessageRead(req: Request, res: Response): Promise<void> {
  const id = String(req.params.id ?? '');
  const parsed = messageReadSchema.safeParse(req.body);
  if (!parsed.success) {
    validationError(res, parsed.error);
    return;
  }
  if (!(await setMessageRead(id, parsed.data.read))) {
    res.status(404).json({ error: 'Message not found' });
    return;
  }
  res.json({ data: { id, read: parsed.data.read } });
}

export async function removeMessage(req: Request, res: Response): Promise<void> {
  const id = String(req.params.id ?? '');
  if (!id || !(await deleteMessage(id))) {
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
  certifications: certificationSchema,
  blog: blogSchema,
  repos: repoSchema,
};
