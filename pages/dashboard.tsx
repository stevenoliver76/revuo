import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        router.push('/login');
        return;
      }

      setUser(session.user);
      setLoading(false);
    };

    fetchUser();
  }, [router]);

  if (loading) return <p className="p-10 text-center">Loading dashboard...</p>;

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Welcome to your dashboard</h1>
      <p className="mb-4 text-gray-600">Logged in as: {user.email}</p>

      {/* We'll add tables and charts here next */}
    </main>
  );
}