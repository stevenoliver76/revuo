// pages/admin.tsx
import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function AdminPage() {
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([
    'changes',
    'events',
    'income',
    'risk',
    'topics',
  ]);
  const [customQuestion, setCustomQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const questions = [
    { id: 'changes', label: 'Have there been any recent changes to your personal or financial situation?' },
    { id: 'events', label: 'Do you expect any significant events or expenses in the next 12–24 months?' },
    { id: 'risk', label: 'Has your attitude to investment risk changed?' },
    { id: 'income', label: 'Is your current income level meeting your needs?' },
    { id: 'topics', label: 'Is there anything specific you’d like to discuss during your upcoming review?' }
  ];

  const handleToggle = (id: string) => {
    setSelectedQuestions(prev =>
      prev.includes(id) ? prev.filter(q => q !== id) : [...prev, id]
    );
  };

  const handleSave = async () => {
    setLoading(true);
    setSuccess(false);

    const { data, error } = await supabase.from('review_configs').insert([
      {
        adviser_id: 'adamfraser',     // Hardcoded for now — can be dynamic later
        client_id: 'demo-client-1',   // Demo client
        selected_questions: selectedQuestions,
        custom_question: customQuestion,
      }
    ]);

    if (error) {
      console.error('❌ Error saving to Supabase:', error.message);
    } else {
      console.log('✅ Saved successfully:', data);
      setSuccess(true);
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10 flex flex-col items-center">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Adviser Dashboard</h1>

        <p className="text-lg mb-4 text-center">Customise the review questions for your client below:</p>

        <div className="space-y-4 mb-6">
          {questions.map(q => (
            <div key={q.id} className="flex items-center space-x-3">
              <input
                type="checkbox"
                id={q.id}
                checked={selectedQuestions.includes(q.id)}
                onChange={() => handleToggle(q.id)}
                className="h-4 w-4"
              />
              <label htmlFor={q.id} className="text-gray-800">{q.label}</label>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <label htmlFor="customQuestion" className="block font-medium mb-2">
            Add a custom question (optional):
          </label>
          <input
            type="text"
            id="customQuestion"
            value={customQuestion}
            onChange={(e) => setCustomQuestion(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2"
            placeholder="Enter your custom question here"
          />
        </div>

        <button
          onClick={handleSave}
          disabled={loading}
          className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-2 rounded w-full"
        >
          {loading ? 'Saving...' : 'Save Config to Supabase'}
        </button>

        {success && (
          <p className="text-green-600 text-center mt-4">✅ Configuration saved successfully!</p>
        )}
      </div>
    </main>
  );
}
