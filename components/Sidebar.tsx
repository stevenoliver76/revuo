// components/Sidebar.tsx
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';

export default function Sidebar() {
  const router = useRouter();

  const isActive = (path: string) => router.pathname === path;

  return (
    <div className="w-64 min-h-screen bg-white border-r px-6 py-8">
      <div className="mb-12">
        <Link href="/dashboard">
          <Image src="/revuo-logo.png" alt="Revuo" width={120} height={40} />
        </Link>
      </div>
      <nav className="space-y-6 text-sm text-gray-800">
        <Link href="/dashboard" className={isActive('/dashboard') ? 'font-bold' : ''}>
          Clients
        </Link>
        <Link href="/dashboard/add-client" className={isActive('/dashboard/add-client') ? 'font-bold' : ''}>
          Add Client
        </Link>
        <Link href="/dashboard/settings" className={isActive('/dashboard/settings') ? 'font-bold' : ''}>
          Settings
        </Link>
      </nav>
    </div>
  );
}