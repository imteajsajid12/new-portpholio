import type { BlogPost } from '../types.js';

export const blog: BlogPost[] = [
  {
    id: 'langchain-agents',
    title: 'Building Intelligent Agents with LangChain and GPT-4',
    excerpt:
      'A comprehensive guide to creating autonomous AI agents that can reason, plan, and execute complex tasks...',
    category: 'AI / ML',
    categoryIcon: 'fas fa-folder',
    categoryAccent: 'text-brand-400',
    date: 'Dec 5, 2026',
    readTime: '8 min read',
    gradient: 'from-brand-600 to-cyan-500',
    icon: 'fas fa-brain',
    author: 'Alex Morgan',
    url: '#',
  },
  {
    id: 'kubernetes-scale',
    title: 'Kubernetes at Scale: Lessons from Running 1000+ Pods',
    excerpt:
      'Real-world insights and battle-tested strategies for managing large-scale Kubernetes clusters in production...',
    category: 'DevOps',
    categoryIcon: 'fas fa-folder',
    categoryAccent: 'text-pink-400',
    date: 'Nov 28, 2026',
    readTime: '12 min read',
    gradient: 'from-pink-500 to-brand-600',
    icon: 'fas fa-server',
    author: 'Alex Morgan',
    url: '#',
  },
  {
    id: 'react-server-components',
    title: 'React 19 Server Components: The Complete Guide',
    excerpt:
      'Deep dive into React Server Components, how they work under the hood, and how to leverage them for better performance...',
    category: 'Performance',
    categoryIcon: 'fas fa-folder',
    categoryAccent: 'text-cyan-400',
    date: 'Nov 15, 2026',
    readTime: '6 min read',
    gradient: 'from-cyan-500 to-green-500',
    icon: 'fas fa-bolt',
    author: 'Alex Morgan',
    url: '#',
  },
];
