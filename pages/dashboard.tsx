import { useEffect, useState } from 'react';
import { useUser } from '@supabase/auth-helpers-react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Dashboard() {
  const user = useUser();
  const [responses, setResponses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchResponses = async () => {
      const { data, error } = await supabase
        .from('client_responses')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching responses:', error.message);
      } else {
        const firmDomain = user.email?.split('@')[1];
        const filtered = data.filter((res) =>
          res.adviser_email?.endsWith(firmDomain)
        );
        setResponses(filtered);
      }

      setLoading(false);
    };

    fetchResponses();
  }, [user]);

  if (!user) return <p>Loading user...</p>;
  if (loading) return <p>Loading responses...</p>;

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Header bar */}
      <header className="flex justify-between items-center p-4 bg-white shadow-md">
        <img
          src="/revuo-logo.png"
          alt="Revuo Logo"
          className="w-24 h-auto"
        />
        <img
          src="/firm-logo.png"
          alt="Firm Logo"
          className="w-24 h-auto"
        />
      </header>

      {/* Dashboard content */}
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-6">Welcome, {user.email}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {responses.length === 0 ? (
            <p>No responses yet.</p>
          ) : (
            responses.map((res, i) => (
              <div
                key={i}
                className="bg-white rounded-lg shadow p-6 border border-gray-200"
              >
                <h2 className="text-lg font-semibold text-orange-600 mb-2">
                  {res.client_name || 'Client'}
                </h2>
                <p className="text-sm text-gray-500 mb-2">
                  {new Date(res.created_at).toLocaleString()}
                </p>
                <p className="text-sm">
                  <strong>Meeting:</strong> {res.meeting_type || 'N/A'}
                </p>

                <div className="mt-4">
                  {Object.entries(res.responses || {}).map(([key, val], idx) => (
                    <p key={idx} className="text-sm text-gray-700">
                      <strong>{key}:</strong> {String(val)}
                    </p>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}