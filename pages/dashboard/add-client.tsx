import { useState } from 'react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';
import Sidebar from '../../components/Sidebar';
import Papa from 'papaparse';

export default function AddClientPage() {
  const supabase = useSupabaseClient();
  const router = useRouter();

  const [name, setName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [reviewDueDate, setReviewDueDate] = useState('');
  const [reviewFrequency, setReviewFrequency] = useState('');
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !clientEmail) return alert('Name and email are required');

    const { error } = await supabase.from('clients').insert({
      name,
      client_email: clientEmail,
      review_due_date: reviewDueDate,
      review_completed: false,
    });

    if (error) {
      alert(error.message);
    } else {
      router.push('/dashboard');
    }
  };

  const handleFrequencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setReviewFrequency(value);

    if (value === '12') {
      setReviewDueDate(getFutureDate(12));
    } else if (value === '6') {
      setReviewDueDate(getFutureDate(6));
    } else {
      setReviewDueDate('');
    }
  };

  const getFutureDate = (months: number): string => {
    const now = new Date();
    now.setMonth(now.getMonth() + months);
    return now.toISOString().split('T')[0];
  };

  const handleCsvUpload = async () => {
    if (!csvFile) return;

    Papa.parse(csvFile, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const data = results.data as any[];

        const formatted = data.map((row) => ({
          name: row.name,
          client_email: row.client_email,
          review_due_date: row.review_due_date || null,
          review_completed: false,
        }));

        const { error } = await supabase.from('clients').insert(formatted);
        if (error) alert(error.message);
        else router.push('/dashboard');
      },
    });
  };

  return (
    <div className="flex min-h-screen bg-[#f8f5ee]">
      <Sidebar />

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h1 className="text-2xl font-bold mb-4">Add New Client</h1>

          <p className="text-sm text-gray-600 mb-4">
            Use this form to add a new client and set when their next review is due.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Client name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded mb-4"
              required
            />

            <input
              type="email"
              placeholder="Client email"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded mb-4"
              required
            />

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Next review due date
              </label>
              <input
                type="date"
                value={reviewDueDate}
                onChange={(e) => setReviewDueDate(e.target.value)}
                className="w-full px-4 py-2 border rounded"
              />
            </div>

            <select
              value={reviewFrequency}
              onChange={handleFrequencyChange}
              className="w-full px-4 py-2 border rounded mb-6"
            >
              <option value="">Review frequency</option>
              <option value="12">Every 12 months</option>
              <option value="6">Every 6 months</option>
              <option value="custom">Other</option>
            </select>

            <button
              type="submit"
              className="w-full bg-[#111827] text-white py-2 rounded hover:bg-black transition"
            >
              Save Client
            </button>
          </form>

          {/* CSV Upload */}
          <hr className="my-6" />
          <h2 className="text-md font-semibold mb-2">Import Clients via CSV:</h2>
          <input
            type="file"
            accept=".csv"
            onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
            className="mb-3"
          />
          <button
            onClick={handleCsvUpload}
            className="bg-[#111827] text-white py-2 px-4 rounded hover:bg-black transition"
          >
            Upload CSV
          </button>

          {/* Help link */}
          <div className="mt-3 text-sm">
            <button
              onClick={() => setIsHelpOpen(true)}
              className="text-blue-600 underline hover:text-blue-800"
            >
              What should my CSV include?
            </button>
          </div>

          {/* Modal */}
          {isHelpOpen && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
              <div className="bg-white p-6 rounded shadow-md max-w-md w-full relative">
                <button
                  onClick={() => setIsHelpOpen(false)}
                  className="absolute top-2 right-3 text-gray-500 hover:text-gray-700"
                >
                  ×
                </button>
                <h3 className="text-lg font-semibold mb-3">CSV Format Guide</h3>
                <p className="text-sm text-gray-700 mb-2">
                  Your CSV file must contain the following columns:
                </p>
                <ul className="text-sm text-gray-600 list-disc pl-5">
                  <li><code>name</code> (required)</li>
                  <li><code>client_email</code> (required)</li>
                  <li><code>review_due_date</code> (optional – format as YYYY-MM-DD)</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}