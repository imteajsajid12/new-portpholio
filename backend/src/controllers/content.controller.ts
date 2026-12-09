import type { Request, Response } from 'express';
import {
  getBlogPost as findBlogPost,
  getGithub as readGithub,
  getPortfolioData,
  getProfile as readProfile,
  listItems,
} from '../db/repositories.js';

export function getPortfolio(_req: Request, res: Response): void {
  res.json({ data: getPortfolioData() });
}

export function getProfile(_req: Request, res: Response): void {
  res.json({ data: readProfile() });
}

export function getSkills(_req: Request, res: Response): void {
  res.json({
    data: {
      skills: listItems('skills'),
      skillGroups: listItems('skill-groups'),
    },
  });
}

export function getProjects(req: Request, res: Response): void {
  const { category } = req.query;
  const projects = listItems('projects');
  const data =
    typeof category === 'string' && category !== 'all'
      ? projects.filter((project) => project.category === category)
      : projects;
  res.json({ data });
}

export function getExperience(_req: Request, res: Response): void {
  res.json({ data: listItems('experience') });
}

export function getEducation(_req: Request, res: Response): void {
  res.json({ data: listItems('education') });
}

export function getBlog(_req: Request, res: Response): void {
  res.json({ data: listItems('blog') });
}

export function getBlogPost(req: Request, res: Response): void {
  const post = findBlogPost(String(req.params.id ?? ''));

  if (!post) {
    res.status(404).json({ error: 'Article not found' });
    return;
  }

  res.json({ data: post });
}

export function getRepos(_req: Request, res: Response): void {
  res.json({ data: { repos: listItems('repos'), stats: readGithub() } });
}
