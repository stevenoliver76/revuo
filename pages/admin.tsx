// pages/admin.tsx
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface Client {
  id: number;
  name: string;
  email: string;
  review_due: string;
  selected_questions: string[];
}

export default function AdminPage() {
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    const fetchClients = async () => {
      const { data, error } = await supabase.from('clients').select('*');
      if (error) console.error('Error fetching clients:', error);
      else setClients(data || []);
    };

    fetchClients();
  }, []);

  return (
    <main className="min-h-screen bg-white px-6 py-12">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Client Review Dashboard</h1>
        <table className="w-full border-collapse table-auto text-sm text-left">
          <thead>
            <tr className="bg-orange-100 text-gray-700">
              <th className="px-4 py-2 font-semibold">Name</th>
              <th className="px-4 py-2 font-semibold">Email</th>
              <th className="px-4 py-2 font-semibold">Review Due</th>
              <th className="px-4 py-2 font-semibold">Questions</th>
              <th className="px-4 py-2 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{client.name}</td>
                <td className="px-4 py-2">{client.email}</td>
                <td className="px-4 py-2">{client.review_due}</td>
                <td className="px-4 py-2">{client.selected_questions.join(', ')}</td>
                <td className="px-4 py-2 space-x-2">
                  <button className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600">Edit</button>
                  <button className="border border-orange-500 text-orange-500 px-3 py-1 rounded hover:bg-orange-100">Send Review</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
