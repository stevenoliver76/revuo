import { useEffect } from 'react';
import { useUser } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { GetServerSidePropsContext } from 'next';

// 🔐 SSR: Session restoration from magic link
export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const supabase = createServerComponentClient({
    cookies: {
      get: (key: string) => ctx.req.cookies[key] || undefined,
    },
  });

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
    },
  };
}

export default function Dashboard() {
  const user = useUser();
  const router = useRouter();

  // Bounce to /login if not signed in
  useEffect(() => {
    if (user === null) {
      router.replace('/login');
    }
  }, [user, router]);

  // Loading state during hydration
  if (user === undefined) {
    return <p>Loading user...</p>;
  }

  // If redirecting, render nothing to avoid flicker
  if (user === null) return null;

  // Signed in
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