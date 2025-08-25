import { useState } from 'react';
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
  const [reviewDue, setReviewDue] = useState('');
  const [frequency, setFrequency] = useState('');
  const [customFrequency, setCustomFrequency] = useState('');
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');

  const handleAddClient = async () => {
    const finalFrequency = frequency === 'other' ? customFrequency : frequency;

    const { error } = await supabase.from('clients').insert([
      {
        name,
        client_email: email,
        review_due_date: reviewDue,
        review_frequency: finalFrequency,
      },
    ]);

    if (error) {
      setMessage(`❌ ${error.message}`);
    } else {
      setMessage('✅ Client added');
      setName('');
      setEmail('');
      setReviewDue('');
      setFrequency('');
      setCustomFrequency('');
    }
  };

  const handleCSVUpload = () => {
    if (!csvFile) return;

    Papa.parse<ClientData>(csvFile, {
      header: true,
      skipEmptyLines: true,
      complete: async function (results) {
        const { data, errors } = results;
        if (errors.length) {
          setMessage(`❌ CSV Error: ${errors[0].message}`);
          return;
        }

        const { error } = await supabase.from('clients').insert(data);
        if (error) {
          setMessage(`❌ ${error.message}`);
        } else {
          setMessage(`✅ ${data.length} clients imported`);
        }
      },
    });
  };

  return (
    <div className="flex min-h-screen bg-[#f8f5ee] text-gray-900">
      <Sidebar />

      <main className="flex-1 p-10">
        <h1 className="text-2xl font-bold mb-6">Add New Client</h1>

        <div className="max-w-md space-y-4 bg-white p-6 rounded shadow">
          <input
            type="text"
            placeholder="Client name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
          <input
            type="email"
            placeholder="Client email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
          <input
            type="date"
            placeholder="Next review due"
            value={reviewDue}
            onChange={(e) => setReviewDue(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          >
            <option value="">Review frequency</option>
            <option value="6 months">Every 6 months</option>
            <option value="1 year">Every 1 year</option>
            <option value="other">Other</option>
          </select>
          {frequency === 'other' && (
            <input
              type="text"
              placeholder="Enter custom frequency"
              value={customFrequency}
              onChange={(e) => setCustomFrequency(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded"
            />
          )}

          <button
            onClick={handleAddClient}
            className="w-full bg-[#111827] text-white py-2 rounded hover:bg-black"
          >
            Save Client
          </button>

          <hr className="my-6" />

          <div>
            <p className="font-medium mb-2">Import Clients via CSV:</p>
            <input
              type="file"
              accept=".csv"
              onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
              className="mb-2"
            />
            <button
              onClick={handleCSVUpload}
              className="bg-gray-800 text-white py-2 px-4 rounded hover:bg-gray-900"
            >
              Upload CSV
            </button>
            <p className="text-sm text-gray-600 mt-2">
              <strong>CSV must include:</strong>{' '}
              <code className="bg-gray-100 px-1 py-0.5 rounded">name</code>,{' '}
              <code className="bg-gray-100 px-1 py-0.5 rounded">client_email</code>,{' '}
              and optionally{' '}
              <code className="bg-gray-100 px-1 py-0.5 rounded">review_due_date</code>.
            </p>
          </div>

          {message && <p className="text-sm mt-4">{message}</p>}
        </div>
      </main>
    </div>
  );
}