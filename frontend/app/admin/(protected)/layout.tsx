import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AdminGuard } from '@/components/admin/AdminGuard';

export const metadata: Metadata = {
  title: 'Admin — Alex Morgan',
  robots: { index: false, follow: false },
};

export default function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  return <AdminGuard>{children}</AdminGuard>;
}
