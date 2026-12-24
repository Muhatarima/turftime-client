'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { getData } from '@/lib/api';

export default function DashboardLayout({ children }) {
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    async function checkUser() {
      const data = await getData('/auth/me');
      const folder = pathname.split('/')[2]; // /dashboard/admin/users gives "admin"

      if (!data.user) {
        router.replace(`/login?next=${pathname}`);
      } else if (folder && folder !== data.user.role) {
        router.replace('/dashboard');
      } else {
        setUser(data.user);
      }
    }
    checkUser();
  }, [pathname, router]);

  if (!user) return <p className="p-10 text-center">Loading...</p>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:flex md:gap-8">
      <aside className="mb-6 flex gap-4 md:w-40 md:flex-col">
        <Link href="/dashboard">Home</Link>
        {user.role === 'player' && <Link href="/dashboard/player/bookings">My bookings</Link>}
        {user.role === 'owner' && <Link href="/dashboard/owner/turfs">My turfs</Link>}
        {user.role === 'owner' && <Link href="/dashboard/owner/bookings">Bookings</Link>}
        {user.role === 'admin' && <Link href="/dashboard/admin/users">Users</Link>}
        {user.role === 'admin' && <Link href="/dashboard/admin/payments">Payments</Link>}
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}
