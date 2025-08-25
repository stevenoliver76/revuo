import { useState } from 'react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';

export default function AddClientPage() {
  const supabase = useSupabaseClient();
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [reviewDueDate, setReviewDueDate] = useState('');
  const [customQuestion, setCustomQuestion] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase.from('clients').insert([
      {
        name,
        client_email: email,
        review_due_date: reviewDueDate,
        custom_question: customQuestion,
        review_completed: false,
      },
    ]);

    if (error) {
      setMessage(`❌ ${error.message}`);
    } else {
      setMessage('✅ Client added!');
      setName('');
      setEmail('');
      setReviewDueDate('');
      setCustomQuestion('');
      setTimeout(() => router.push('/dashboard'), 1500);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f2ea] flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-xl space-y-4"
      >
        <h2 className="text-2xl font-bold mb-4">Add New Client</h2>

        <input
          type="text"
          placeholder="Client Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="email"
          placeholder="Client Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="date"
          value={reviewDueDate}
          onChange={(e) => setReviewDueDate(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="text"
          placeholder="Custom Question (optional)"
          value={customQuestion}
          onChange={(e) => setCustomQuestion(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-[#111827] text-white font-semibold py-2 rounded hover:bg-black"
        >
          Save Client
        </button>

        {message && <p className="text-sm mt-2">{message}</p>}
      </form>
    </div>
  );
}