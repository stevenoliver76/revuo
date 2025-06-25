// pages/index.tsx

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase';

const defaultQuestions = [
  { id: 'q1', text: 'Has anything changed in your personal or financial situation?' },
  { id: 'q2', text: 'Do you have any new financial goals?' },
  { id: 'q3', text: 'Are you expecting any major life events?' },
  { id: 'q4', text: 'Are you satisfied with your current investment strategy?' },
  { id: 'q5', text: 'Would you like to review your insurance coverage?' },
];

export default function Home() {
  const router = useRouter();
  const { client_id } = router.query;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({
    meetingType: 'in_person',
    location: '',
    answers: {},
  });
  const [selectedQuestions, setSelectedQuestions] = useState<any[]>([]);
  const [customQuestion, setCustomQuestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!client_id) return;

    const fetchReviewConfig = async () => {
      const { data, error } = await supabase
        .from('review_configs')
        .select('selected_questions, custom_question')
        .eq('client_id', client_id)
        .single();

      if (error) {
        console.error('Error fetching review config:', error);
        return;
      }

      const selected = defaultQuestions.filter(q =>
        data.selected_questions.includes(q.id)
      );

      setSelectedQuestions(selected);
      setCustomQuestion(data.custom_question);
      setLoading(false);
    };

    fetchReviewConfig();
  }, [client_id]);

  if (loading) {
    return (
      <main
        className="min-h-screen flex items-center justify-center"
        style={{
          backgroundImage: 'url(/logo.png)',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundSize: '1200px',
          backgroundColor: 'rgba(255, 255, 255, 0.5)',
        }}
      >
        <p className="text-xl">Loading...</p>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: 'url(/logo.png)',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: '2400px',
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
      }}
    >
      <div className="bg-white bg-opacity-90 max-w-xl w-full p-8 rounded shadow-lg">
        {step === 1 && (
          <>
            <h1 className="text-3xl font-bold mb-4 text-center">
              Your Upcoming Review
            </h1>
            <p className="text-gray-700 mb-6 text-center">
              Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => setStep(2)}
                className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
              >
                Start
              </button>
            </div>
          </>
        )}

        {step === 2 && selectedQuestions.length > 0 && (
          <>
            <h2 className="text-xl font-semibold mb-4 text-center">
              A few quick questions
            </h2>
            {selectedQuestions.map((q, idx) => (
              <div key={q.id} className="mb-4">
                <p className="mb-2 font-medium">{q.text}</p>
                <div className="flex gap-4 justify-center">
                  <button
                    className={`px-4 py-2 rounded ${
                      formData.answers[q.id] === 'yes'
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-200'
                    }`}
                    onClick={() =>
                      setFormData({
                        ...formData,
                        answers: { ...formData.answers, [q.id]: 'yes' },
                      })
                    }
                  >
                    Yes
                  </button>
                  <button
                    className={`px-4 py-2 rounded ${
                      formData.answers[q.id] === 'no'
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-200'
                    }`}
                    onClick={() =>
                      setFormData({
                        ...formData,
                        answers: { ...formData.answers, [q.id]: 'no' },
                      })
                    }
                  >
                    No
                  </button>
                </div>
                {formData.answers[q.id] === 'yes' && (
                  <input
                    type="text"
                    placeholder="Please specify"
                    className="mt-2 p-2 w-full border rounded"
                    value={formData.answers[`${q.id}_detail`] || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        answers: {
                          ...formData.answers,
                          [`${q.id}_detail`]: e.target.value,
                        },
                      })
                    }
                  />
                )}
              </div>
            ))}

            {customQuestion && (
              <div className="mb-4">
                <p className="mb-2 font-medium">{customQuestion}</p>
                <input
                  type="text"
                  className="p-2 w-full border rounded"
                  value={formData.answers['custom'] || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      answers: { ...formData.answers, custom: e.target.value },
                    })
                  }
                />
              </div>
            )}

            <div className="flex justify-between mt-6">
              <button
                onClick={() => setStep(step - 1)}
                className="text-gray-600 underline"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
              >
                Next
              </button>
            </div>
          </>
        )}

        {/* You can continue to step 3 logic below (meeting type, calendar, etc.) unchanged */}
      </div>
    </main>
  );
}
