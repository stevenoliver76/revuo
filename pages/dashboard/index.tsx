import { useEffect, useState } from 'react';
import { useUser } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';
import { GetServerSidePropsContext } from 'next';
import { createServerSupabaseClient } from '@supabase/auth-helpers-nextjs';
import Sidebar from '../../components/Sidebar';
import { supabase } from '../../lib/supabase';

// 🔐 SSR session enforcement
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

// 🧠 Client type (optional)
type Client = {
  id: string;
  name: string;
  client_email: string;
  review_due_date: string;
  selected_questions: string[];
  custom_question?: string;
  review_completed: boolean;
  created_at: string;
};

export default function Dashboard() {
  const user = useUser();
  const router = useRouter();
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    if (user === null) {
      router.replace('/login');
    }
  }, [user, router]);

  useEffect(() => {
    const loadClients = async () => {
      const { data, error } = await supabase.from('clients').select('*');
      if (error) {
        console.error('Error loading clients:', error.message);
      } else {
        setClients(data || []);
      }
    };

    if (user) {
      loadClients();
    }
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

          {clients.length === 0 ? (
            <p>No clients yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="bg-white rounded shadow p-4 border border-gray-200"
                >
                  <h2 className="text-lg font-semibold">{client.name}</h2>
                  <p>Email: {client.client_email}</p>
                  <p>Next Review: {client.review_due_date || 'Not set'}</p>
                  <p>
                    Status:{' '}
                    {client.review_completed ? '✅ Completed' : '⏳ Not completed'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}