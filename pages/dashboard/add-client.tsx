import { useState, ChangeEvent } from 'react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';
import Papa from 'papaparse';
import Sidebar from '../../components/Sidebar';

interface ClientData {
  name: string;
  client_email: string;
  review_due_date?: string;
}

export default function AddClientPage() {
  const supabase = useSupabaseClient();
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [reviewDate, setReviewDate] = useState('');
  const [reviewType, setReviewType] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let finalReviewDate = reviewDate;

    if (!finalReviewDate && reviewType) {
      const today = new Date();
      if (reviewType === '1year') {
        today.setFullYear(today.getFullYear() + 1);
      } else if (reviewType === '6months') {
        today.setMonth(today.getMonth() + 6);
      }
      finalReviewDate = today.toISOString().split('T')[0];
    }

    const { error } = await supabase.from('clients').insert([
      {
        name,
        client_email: email,
        review_due_date: finalReviewDate,
        review_completed: false,
      },
    ]);

    if (error) {
      setMessage(`❌ Error: ${error.message}`);
    } else {
      setMessage('✅ Client added!');
      setName('');
      setEmail('');
      setReviewDate('');
      setReviewType('');
    }
  };

  const handleCSVUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const data: ClientData[] = results.data as ClientData[];

        const { error } = await supabase.from('clients').insert(
          data.map((client) => ({
            name: client.name,
            client_email: client.client_email,
            review_due_date: client.review_due_date || null,
            review_completed: false,
          }))
        );

        if (error) {
          setMessage(`❌ CSV Import Error: ${error.message}`);
        } else {
          setMessage('✅ Clients imported from CSV!');
        }
      },
    });
  };

  return (
    <div className="flex min-h-screen bg-[#f5f2ea] text-gray-900">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-lg mx-auto bg-white p-8 rounded shadow">
          <h1 className="text-2xl font-bold mb-6">Add New Client</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Client name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-gray-300 rounded px-4 py-2"
            />
            <input
              type="email"
              placeholder="Client email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded px-4 py-2"
            />
            <input
              type="date"
              value={reviewDate}
              onChange={(e) => setReviewDate(e.target.value)}
              className="w-full border border-gray-300 rounded px-4 py-2"
            />
            <select
              value={reviewType}
              onChange={(e) => setReviewType(e.target.value)}
              className="w-full border border-gray-300 rounded px-4 py-2"
            >
              <option value="">Or select frequency</option>
              <option value="1year">Every 1 year</option>
              <option value="6months">Every 6 months</option>
              <option value="other">Other</option>
            </select>

            <button
              type="submit"
              className="w-full bg-[#111827] text-white py-2 rounded hover:bg-black transition"
            >
              Save Client
            </button>
          </form>

          <hr className="my-6" />

          <div className="space-y-2">
            <label className="block font-medium">Import Clients via CSV:</label>
            <input type="file" accept=".csv" onChange={handleCSVUpload} />
            <p className="text-sm text-gray-600">
              Must include: <code>name</code>, <code>client_email</code>, optional <code>review_due_date</code>
            </p>
          </div>

          {message && (
            <p className="mt-4 text-sm text-gray-700">{message}</p>
          )}
        </div>
      </main>
    </div>
  );
}