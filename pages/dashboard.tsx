import { useEffect } from 'react';
import { useUser } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';
import { GetServerSidePropsContext } from 'next';
import { createServerSupabaseClient } from '@supabase/auth-helpers-nextjs';

// 🔐 SSR: Session restoration from magic link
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

  useEffect(() => {
    if (user === null) {
      router.replace('/login');
    }
  }, [user, router]);

  if (user === undefined) return <p>Loading user...</p>;
  if (user === null) return null;

  return (
    <main className="min-h-screen bg-[#F5F2EA]">
      <header className="flex items-center justify-between p-4">
        <img src="/revuo-logo.png" alt="Revuo" className="h-12 w-auto" />
        <img src="/logo.png" alt="Firm" className="h-12 w-auto" />
      </header>

      <section className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-semibold">Welcome, {user.email}</h1>
        {/* your dashboard content goes here */}
      </section>
    </main>
  );
}