import { useEffect, useState } from 'react';
import { useUser } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';
import { GetServerSidePropsContext } from 'next';
import { createServerSupabaseClient } from '@supabase/auth-helpers-nextjs';
import Sidebar from '../../components/Sidebar';

type Client = {
  id: string;
  name: string;
  email: string;
  next_review_date: string | null;
  status: string | null;
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const supabase = createServerSupabaseClient(ctx);
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    };
  }

  return {
    props: {
      initialSession: session,
      user: session.user,
    },
  };
}

export default function Dashboard() {
  const user = useUser();
  const router = useRouter();
  const [clients, setClients] = useState<Client[]>([]); // ✅ typed correctly

  useEffect(() => {
    if (user === null) {
      router.replace('/login');
    }
  }, [user, router]);

  useEffect(() => {
    const fetchClients = async () => {
      if (!user?.email) return;

      const res = await fetch(`/api/clients?adviser_email=${user.email}`);
      const data = await res.json();
      setClients(data || []);
    };

    fetchClients();
  }, [user]);

  if (user === undefined) return <p>Loading user...</p>;
  if (user === null) return null;

  return (
    <div className="flex min-h-screen bg-[#F5F2EA] text-gray-900">
      <Sidebar />
      <div className="flex-1 p-8">
        <header className="flex items-center justify-between mb-6">
          <img src="/revuo-logo.png" alt="Revuo" className="h-12 w-auto" />
          <img src="/logo.png" alt="Firm" className="h-12 w-auto" />
        </header>

        <section className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-semibold mb-4">Welcome, {user.email}</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {clients.length > 0 ? (
              clients.map((client) => (
                <div key={client.id} className="bg-white p-4 shadow rounded">
                  <h2 className="font-bold text-lg">{client.name}</h2>
                  <p className="text-sm text-gray-600">{client.email}</p>
                  <p className="text-sm">Next Review: {client.next_review_date || 'Not set'}</p>
                  <p className="text-sm">Status: {client.status || 'Pending'}</p>
                </div>
              ))
            ) : (
              <p>No clients yet.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}