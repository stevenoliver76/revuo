import { useState, useEffect } from 'react';
import { useSupabaseClient, useUser } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';
import Image from 'next/image';

export default function LoginPage() {
  const supabase = useSupabaseClient();
  const user = useUser();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    const { error } = await supabase.auth.signInWithOtp({
  email,
  options: {
    emailRedirectTo: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard`,  // ✅ NOT just the base URL
  },
});

    if (error) {
      console.error(error.message);
      setMessage('❌ ' + error.message);
    } else {
      setMessage('✅ Logged in! Redirecting...');
      router.push('/dashboard');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setMessage('✅ Logged out.');
  };

  // If already logged in, redirect to dashboard immediately
  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f8f5ee]">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow text-center">

        {/* Revuo logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/revuo-logo.png"
            alt="Revuo Logo"
            width={180}
            height={180}
            priority
          />
        </div>

        <h1 className="text-2xl font-bold text-[#111827] mb-2">Sign in to Revuo</h1>
        <p className="text-gray-600 mb-6">Enter your email and password</p>

        {!user ? (
          <form onSubmit={handleLogin}>
            <input
              type="email"
              required
              placeholder="you@firmname.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-[#111827]"
            />
            <input
              type="password"
              required
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-[#111827]"
            />
            <button
              type="submit"
              className="w-full bg-[#111827] hover:bg-black text-white font-semibold py-2 px-4 rounded transition"
            >
              Sign In
            </button>
          </form>
        ) : (
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition"
          >
            Logout
          </button>
        )}

        {message && (
          <p className="mt-4 text-sm text-gray-700">{message}</p>
        )}
      </div>
    </div>
  );
}