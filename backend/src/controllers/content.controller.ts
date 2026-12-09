import type { Request, Response } from 'express';
import {
  profile,
  skills,
  skillGroups,
  projects,
  experience,
  education,
  blog,
  repos,
  github,
  portfolio,
} from '../data/index.js';

export function getPortfolio(_req: Request, res: Response): void {
  res.json({ data: portfolio });
}

export function getProfile(_req: Request, res: Response): void {
  res.json({ data: profile });
}

export function getSkills(_req: Request, res: Response): void {
  res.json({ data: { skills, skillGroups } });
}

export function getProjects(req: Request, res: Response): void {
  const { category } = req.query;
  const data =
    typeof category === 'string' && category !== 'all'
      ? projects.filter((project) => project.category === category)
      : projects;
  res.json({ data });
}

export function getExperience(_req: Request, res: Response): void {
  res.json({ data: experience });
}

export function getEducation(_req: Request, res: Response): void {
  res.json({ data: education });
}

export function getBlog(_req: Request, res: Response): void {
  res.json({ data: blog });
}

export function getRepos(_req: Request, res: Response): void {
  res.json({ data: { repos, stats: github } });
}
