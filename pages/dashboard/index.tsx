import { useEffect, useState } from 'react';
import { useUser } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';
import { GetServerSidePropsContext } from 'next';
import { createServerSupabaseClient } from '@supabase/auth-helpers-nextjs';
import { createPagesBrowserClient } from '@supabase/auth-helpers-nextjs';
import Sidebar from '../../components/Sidebar';
import ClientCard from '../../components/ClientCard';

// 🔐 SSR: Session restoration from login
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
  const [clients, setClients] = useState([]);

  useEffect(() => {
    if (user === null) {
      router.replace('/login');
    }
  }, [user, router]);

  useEffect(() => {
    const fetchClients = async () => {
      const supabase = createPagesBrowserClient();
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .eq('adviser_email', user?.email);

      if (error) {
        console.error('Error loading clients:', error.message);
      } else {
        setClients(data || []);
      }
    };

    if (user?.email) fetchClients();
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
          <h1 className="text-2xl font-semibold mb-6">Welcome, {user.email}</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {clients.map((client) => (
              <ClientCard key={client.id} client={client} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}