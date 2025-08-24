import { useState } from 'react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import Image from 'next/image';

export default function LoginPage() {
  const supabase = useSupabaseClient();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('🔐 Login button clicked');

    if (!email) {
      setErrorMsg('Please enter an email address.');
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: 'https://revuo.vercel.app/dashboard', // 🔁 Update this to your live domain
      },
    });

    if (error) {
      console.error('❌ Error sending magic link:', error.message);
      setErrorMsg('Failed to send magic link. Please try again.');
    } else {
      console.log('✅ Magic link sent');
      setSent(true);
    }
  };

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
        <p className="text-gray-600 mb-6">You’ll receive a magic link in your inbox</p>

        {sent ? (
          <p className="text-green-600 font-medium">✅ Magic link sent! Check your inbox.</p>
        ) : (
          <form onSubmit={handleLogin}>
            <input
              type="email"
              required
              placeholder="you@firmname.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-[#111827]"
            />
            <button
              type="submit"
              className="w-full bg-[#111827] hover:bg-black text-white font-semibold py-2 px-4 rounded transition"
            >
              Send Magic Link
            </button>

            {errorMsg && (
              <p className="mt-4 text-red-600 font-medium">{errorMsg}</p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}