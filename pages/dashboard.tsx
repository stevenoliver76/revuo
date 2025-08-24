import { useEffect, useState } from 'react';
import { useUser, useSupabaseClient } from '@supabase/auth-helpers-react';

export default function Dashboard() {
  const user = useUser();
  const supabase = useSupabaseClient();
  const [responses, setResponses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchResponses();
    }
  }, [user]);

  const fetchResponses = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('client_responses')
      .select('*')
      .eq('adviser_email', user?.email);

    if (error) {
      console.error('Error fetching responses:', error.message);
    } else {
      setResponses(data);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f6f2] text-gray-900 p-8">
      <h1 className="text-3xl font-semibold mb-6">Your Clients</h1>

      {loading ? (
        <p className="text-gray-600">Loading responses...</p>
      ) : responses.length === 0 ? (
        <p className="text-gray-500">No responses yet.</p>
      ) : (
        <div className="space-y-4">
          {responses.map((res, idx) => (
            <div key={idx} className="bg-white shadow-sm rounded p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-2">Client ID: {res.client_id}</p>
              <p className="font-medium">Meeting Type: <span className="capitalize">{res.meeting_type}</span></p>
              <p className="text-sm text-gray-700">Location: {res.location}</p>
              <p className="text-sm text-gray-700">Custom Note: {res.custom_location_note}</p>

              {res.custom_response && (
                <div className="mt-2">
                  <h4 className="font-semibold">Responses:</h4>
                  <pre className="text-sm whitespace-pre-wrap text-gray-800">{JSON.stringify(res.custom_response, null, 2)}</pre>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}