'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { BrandName, initialOf } from '@/components/ui/BrandName';
import { useActiveSection } from '@/hooks/useActiveSection';
import type { SocialLink } from '@/lib/types';

interface NavItem {
  id: string;
  label: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'fas fa-home' },
  { id: 'about', label: 'About', icon: 'fas fa-user' },
  { id: 'experience', label: 'Experience', icon: 'fas fa-briefcase' },
  { id: 'education', label: 'Education', icon: 'fas fa-graduation-cap' },
  { id: 'certifications', label: 'Certifications', icon: 'fas fa-certificate' },
  { id: 'skills', label: 'Skills', icon: 'fas fa-code' },
  { id: 'projects', label: 'Projects', icon: 'fas fa-rocket' },
  { id: 'blog', label: 'Blog', icon: 'fas fa-blog' },
  { id: 'github', label: 'GitHub', icon: 'fab fa-github' },
  { id: 'contact', label: 'Contact', icon: 'fas fa-envelope' },
];

const DESKTOP_IDS = [
  'home',
  'about',
  'experience',
  'certifications',
  'skills',
  'projects',
  'blog',
  'contact',
];
const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

interface NavbarProps {
  name: string;
  resumeUrl: string;
  social: SocialLink[];
}

export function Navbar({ name, resumeUrl, social }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);
  const desktopItems = NAV_ITEMS.filter((item) => DESKTOP_IDS.includes(item.id));

  return (
    <>
      <nav
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled && 'glass shadow-lg',
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <a href="#home" className="group flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500 text-lg font-bold text-white transition-transform group-hover:scale-110">
                {initialOf(name)}
              </div>
              <BrandName
                name={name}
                className="hidden max-w-[14rem] truncate text-lg font-bold sm:block"
              />
            </a>

            <div className="hidden items-center gap-6 lg:flex xl:gap-8">
              {desktopItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    'nav-link text-sm font-medium text-gray-300 transition hover:text-white',
                    active === item.id && 'active',
                  )}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <a
                href="#contact"
                className="btn-shine glow-btn hidden rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-2.5 text-sm font-medium text-white md:inline-flex"
              >
                Hire Me
              </a>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl glass lg:hidden"
              >
                <i className="fas fa-bars" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={cn(
          'fixed inset-0 z-[55] bg-black/50 transition-opacity',
          open ? 'opacity-100' : 'pointer-events-none hidden opacity-0',
        )}
        onClick={close}
        aria-hidden="true"
      />

      <aside
        className={cn(
          'fixed right-0 top-0 z-[60] h-full w-80 max-w-[85vw] glass shadow-2xl transition-transform duration-300',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
        aria-hidden={!open}
      >
        <div className="p-6">
          <div className="mb-8 flex items-center justify-between">
            <span className="text-lg font-bold">Menu</span>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass"
            >
              <i className="fas fa-times" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={close}
                className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-white/10"
              >
                <i className={cn(item.icon, 'w-5 text-brand-400')} /> {item.label}
              </a>
            ))}
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <a
              href={resumeUrl}
              className="mb-3 flex items-center gap-3 text-sm text-gray-400 hover:text-white"
            >
              <i className="fas fa-download" /> Download Resume
            </a>
            <SocialLinks
              links={social}
              gap="gap-3"
              itemClassName="h-10 w-10"
              className="mt-4"
            />
          </div>
        </div>
      </aside>
    </>
  );
}
