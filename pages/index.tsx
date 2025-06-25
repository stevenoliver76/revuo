import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase';

const QUESTIONS: Record<string, string> = {
  q1: 'Have there been any recent changes to your personal or financial situation?',
  q2: 'Do you expect any significant events or expenses in the next 12–24 months?',
  q3: 'Has your attitude to investment risk changed?',
  q4: 'Is your current income level meeting your needs?',
  q5: 'Is there anything specific you’d like to discuss during your upcoming review?',
};

export default function Home() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [customQuestion, setCustomQuestion] = useState('');
  const [meetingType, setMeetingType] = useState<'virtual' | 'in_person' | null>(null);
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);

  const clientId = router.query.client_id as string;

  useEffect(() => {
    const fetchConfig = async () => {
      if (!clientId) return;

      const { data, error } = await supabase
        .from('review_configs')
        .select('*')
        .eq('client_id', clientId)
        .single();

      if (data) {
        setSelectedQuestions(data.selected_questions || []);
        setCustomQuestion(data.custom_question || '');
      }

      setLoading(false);
    };

    fetchConfig();
  }, [clientId]);

  const currentKey = selectedQuestions[step - 1];

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [currentKey]: value });
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: 'url(/logo.png)',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: '1200px',
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
      }}
    >
      <div className="bg-white bg-opacity-90 shadow-xl p-6 rounded-lg max-w-xl w-full text-center">
        {step === 0 && (
          <>
            <h1 className="text-2xl font-bold mb-4">Your Upcoming Review</h1>
            <p className="mb-6 text-gray-700">
              Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
            </p>
            <button
              onClick={() => setStep(1)}
              className="bg-orange-600 text-white px-6 py-2 rounded hover:bg-orange-700"
            >
              Start
            </button>
          </>
        )}

        {step > 0 && step <= selectedQuestions.length && (
          <>
            <h2 className="text-lg font-semibold mb-4">{QUESTIONS[currentKey as keyof typeof QUESTIONS]}</h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => handleAnswer('Yes')}
                className={`px-4 py-2 rounded border ${
                  answers[currentKey] === 'Yes' ? 'bg-orange-600 text-white' : 'bg-white'
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer('No')}
                className={`px-4 py-2 rounded border ${
                  answers[currentKey] === 'No' ? 'bg-orange-600 text-white' : 'bg-white'
                }`}
              >
                No
              </button>
            </div>

            {answers[currentKey] === 'Yes' && (
              <textarea
                className="w-full border rounded p-2 mb-4"
                placeholder="Please specify..."
                value={answers[`${currentKey}_detail`] || ''}
                onChange={(e) =>
                  setAnswers({ ...answers, [`${currentKey}_detail`]: e.target.value })
                }
              />
            )}

            <div className="flex justify-between mt-4">
              <button
                onClick={() => setStep(step - 1)}
                className="text-gray-500 underline"
                disabled={step === 1}
              >
                Back
              </button>
              <button
                onClick={() => setStep(step + 1)}
                className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === selectedQuestions.length + 1 && customQuestion && (
          <>
            <h2 className="text-lg font-semibold mb-4">{customQuestion}</h2>
            <textarea
              className="w-full border rounded p-2 mb-4"
              placeholder="Type your response..."
              value={answers.custom || ''}
              onChange={(e) => setAnswers({ ...answers, custom: e.target.value })}
            />
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setStep(step - 1)}
                className="text-gray-500 underline"
              >
                Back
              </button>
              <button
                onClick={() => setStep(step + 1)}
                className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === selectedQuestions.length + (customQuestion ? 2 : 1) && (
          <>
            <h2 className="text-lg font-semibold mb-4">How would you like to meet?</h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => setMeetingType('virtual')}
                className={`px-4 py-2 rounded border ${
                  meetingType === 'virtual' ? 'bg-orange-600 text-white' : 'bg-white'
                }`}
              >
                Video Call
              </button>
              <button
                onClick={() => setMeetingType('in_person')}
                className={`px-4 py-2 rounded border ${
                  meetingType === 'in_person' ? 'bg-orange-600 text-white' : 'bg-white'
                }`}
              >
                In Person
              </button>
            </div>

            {meetingType === 'in_person' && (
              <div className="mb-4">
                <label className="block mb-2 font-medium">Select location:</label>
                <select
                  className="w-full border rounded p-2"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  <option value="">Choose one</option>
                  <option value="home">My Home Address</option>
                  <option value="office">Harvest Associates</option>
                  <option value="other">Another Location (specify in notes)</option>
                </select>
              </div>
            )}

            <button className="bg-orange-600 text-white px-6 py-2 rounded hover:bg-orange-700">
              Book Your Meeting
            </button>
          </>
        )}
      </div>
    </main>
  );
}
