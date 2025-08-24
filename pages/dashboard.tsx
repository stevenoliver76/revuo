import { useEffect } from 'react';
import { useUser } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const user = useUser();             // null when signed out, object when signed in
  const router = useRouter();

  // If not signed in, bounce to /login once on mount/update
  useEffect(() => {
    // user === null => definitely signed out
    if (user === null) {
      router.replace('/login');
    }
  }, [user, router]);

  // Brief loading state while Next/Supabase rehydrates on first load
  if (user === undefined) {
    return <p>Loading user...</p>; // undefined can occur momentarily during hydration
  }

  // If we're redirecting (user === null), render nothing to avoid flicker
  if (user === null) return null;

  // Signed in
  return (
    <main className="min-h-screen bg-[#F5F2EA]">
      <header className="flex items-center justify-between p-4">
        {/* ≈ 1 inch tall on typical laptop screens */}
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
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { GetServerSidePropsContext } from 'next';
import { getUser } from '@supabase/auth-helpers-react';

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const supabase = createServerComponentClient({ cookies: () => ctx.req.cookies });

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