// pages/dashboard/add-client.tsx
import { useState } from 'react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';
import Papa from 'papaparse';
import Sidebar from '../../components/Sidebar';

export default function AddClientPage() {
  const supabase = useSupabaseClient();
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [reviewDueDate, setReviewDueDate] = useState('');
  const [reviewFrequency, setReviewFrequency] = useState('');
  const [csvFile, setCsvFile] = useState<File | null>(null);

  const handleAddClient = async () => {
    if (!name || !email || !reviewDueDate) return alert('Please complete all required fields.');

    const { error } = await supabase.from('clients').insert([
      {
        name,
        client_email: email,
        review_due_date: reviewDueDate,
        review_frequency: reviewFrequency || 'Other',
        review_completed: false,
      },
    ]);

    if (error) {
      alert('Failed to save client');
    } else {
      setName('');
      setEmail('');
      setReviewDueDate('');
      setReviewFrequency('');
      router.push('/dashboard');
    }
  };

  const handleCsvUpload = () => {
    if (!csvFile) return;

    Papa.parse(csvFile, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const clients = results.data as {
          name: string;
          client_email: string;
          review_due_date?: string;
          review_frequency?: string;
        }[];

        const formattedClients = clients.map((client) => ({
          name: client.name,
          client_email: client.client_email,
          review_due_date: client.review_due_date || null,
          review_frequency: client.review_frequency || 'Other',
          review_completed: false,
        }));

        const { error } = await supabase.from('clients').insert(formattedClients);
        if (error) {
          alert('CSV upload failed');
        } else {
          router.push('/dashboard');
        }
      },
    });
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 flex justify-center items-start p-12 bg-[#f8f5ee] min-h-screen">
        <div className="w-full max-w-md bg-white rounded-lg p-8 shadow">
          <h1 className="text-2xl font-bold mb-4">Add New Client</h1>
          <p className="text-sm text-gray-600 mb-6">
            Use this form to add a new client and set when their next review is due.
          </p>

          <input
            type="text"
            placeholder="Client name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded mb-4"
          />
          <input
            type="email"
            placeholder="Client email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded mb-4"
          />

          <label className="text-sm font-medium text-gray-700 mb-1">Next review due date</label>
          <input
            type="date"
            value={reviewDueDate}
            onChange={(e) => setReviewDueDate(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded mb-4"
          />

          <select
            value={reviewFrequency}
            onChange={(e) => setReviewFrequency(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded mb-6"
          >
            <option value="">Review frequency</option>
            <option value="Every 12 months">Every 12 months</option>
            <option value="Every 6 months">Every 6 months</option>
            <option value="Other">Other (manually select when emails are sent)</option>
          </select>

          <button
            onClick={handleAddClient}
            className="w-full bg-[#111827] text-white py-2 rounded hover:bg-black mb-6"
          >
            Save Client
          </button>

          <hr className="my-6" />

          <h2 className="font-semibold text-sm mb-2">Import Clients via CSV:</h2>
          <input
            type="file"
            accept=".csv"
            onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
            className="mb-2"
          />
          <button
            onClick={handleCsvUpload}
            className="bg-[#111827] text-white py-2 px-4 rounded hover:bg-black"
          >
            Upload CSV
          </button>

          <p
            className="text-sm text-blue-600 mt-3 underline cursor-pointer"
            onClick={() =>
              alert(
                `CSV must include:
- name
- client_email
- optionally: review_due_date
- optionally: review_frequency (e.g., Every 6 months, Every 12 months). 
If review_frequency is not included, it will default to 'Other'.`
              )
            }
          >
            What should my CSV include?
          </p>
        </div>
      </div>
    </div>
  );
}