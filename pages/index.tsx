// pages/index.tsx
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const QUESTIONS: { [key: string]: string } = {
  q1: 'Have there been any major changes in your personal or financial life over the last year?',
  q2: 'Do you anticipate any major financial events in the next 12 months?',
  q3: 'Would you like us to review your pension arrangements?',
  q4: 'Are you happy with your current investment strategy?',
  q5: 'Would you like us to check your life insurance or protection needs?',
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [formData, setFormData] = useState({
    meetingType: 'in_person',
    location: 'Harvest Associates',
  });
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [customQuestion, setCustomQuestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConfig = async () => {
      const clientId = new URLSearchParams(window.location.search).get('client_id');
      if (clientId) {
        const { data, error } = await supabase
          .from('review_configs')
          .select('*')
          .eq('client_id', clientId)
          .single();

        if (data) {
          setSelectedQuestions(data.selected_questions || []);
          if (data.custom_question) setCustomQuestion(data.custom_question);
        } else {
          console.error('Config fetch error:', error);
        }
      }
      setLoading(false);
    };

    fetchConfig();
  }, []);

  const currentKey = selectedQuestions[step - 1];

  const handleAnswer = (answer: string) => {
    if (currentKey) {
      setAnswers((prev) => ({ ...prev, [currentKey]: answer }));
    }
  };

  const handleNext = () => {
    if (step < selectedQuestions.length + (customQuestion ? 1 : 0)) {
      setStep((prev) => prev + 1);
    } else {
      setStep(selectedQuestions.length + (customQuestion ? 1 : 0) + 1); // Proceed to meeting
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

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
      <div className="max-w-xl w-full bg-white bg-opacity-90 p-6 rounded shadow-lg">
        {step === 0 && (
          <>
            <h1 className="text-3xl font-bold mb-4 text-center">Your Upcoming Review</h1>
            <p className="text-gray-700 mb-6 text-center">
              Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => !loading && setStep(1)}
                className={`px-6 py-2 rounded text-white ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'}`}
                disabled={loading}
              >
                {loading ? 'Loading...' : 'Start'}
              </button>
            </div>
          </>
        )}

        {step > 0 && step <= selectedQuestions.length && currentKey && (
          <>
            <h2 className="text-lg font-semibold mb-4">{QUESTIONS[currentKey]}</h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => handleAnswer('Yes')}
                className={`px-4 py-2 rounded border ${answers[currentKey] === 'Yes' ? 'bg-orange-500 text-white' : 'bg-white'}`}
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer('No')}
                className={`px-4 py-2 rounded border ${answers[currentKey] === 'No' ? 'bg-orange-500 text-white' : 'bg-white'}`}
              >
                No
              </button>
            </div>
            {answers[currentKey] === 'Yes' && (
              <input
                type="text"
                placeholder="Please specify..."
                className="w-full p-2 border rounded mb-4"
              />
            )}
            <div className="flex justify-between">
              <button onClick={handleBack} className="text-sm text-gray-500">Back</button>
              <button onClick={handleNext} className="text-sm text-orange-600">Next</button>
            </div>
          </>
        )}

        {customQuestion && step === selectedQuestions.length + 1 && (
          <>
            <h2 className="text-lg font-semibold mb-4">{customQuestion}</h2>
            <input
              type="text"
              placeholder="Your response..."
              className="w-full p-2 border rounded mb-4"
            />
            <div className="flex justify-between">
              <button onClick={handleBack} className="text-sm text-gray-500">Back</button>
              <button onClick={handleNext} className="text-sm text-orange-600">Next</button>
            </div>
          </>
        )}

        {step === selectedQuestions.length + (customQuestion ? 2 : 1) && (
          <>
            <h2 className="text-xl font-semibold mb-2 text-center">How would you prefer to meet?</h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => setFormData({ ...formData, meetingType: 'in_person' })}
                className={`px-4 py-2 rounded border ${formData.meetingType === 'in_person' ? 'bg-orange-500 text-white' : 'bg-white'}`}
              >
                In Person
              </button>
              <button
                onClick={() => setFormData({ ...formData, meetingType: 'virtual' })}
                className={`px-4 py-2 rounded border ${formData.meetingType === 'virtual' ? 'bg-orange-500 text-white' : 'bg-white'}`}
              >
                Video Call
              </button>
            </div>

            {formData.meetingType === 'in_person' && (
              <div className="mb-4">
                <h3 className="text-md font-semibold mb-2">Where would you prefer to meet?</h3>
                <select
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full p-2 border rounded"
                >
                  <option value="My home address">My home address</option>
                  <option value="Harvest Associates">Harvest Associates</option>
                  <option value="Another Location">Another Location (specify in notes)</option>
                </select>
              </div>
            )}

            <iframe
              src={`https://cal.com/adamfraser/${formData.meetingType}`}
              className="w-full h-[700px] border-none"
              title="Booking"
            />

            <p className="text-sm text-center mt-4">
              {formData.meetingType === 'in_person' ? (
                <>
                  Don’t see a time that works?{' '}
                  <button
                    onClick={() => setFormData({ ...formData, meetingType: 'virtual' })}
                    className="underline text-blue-600 hover:text-blue-800"
                  >
                    Try a video call instead
                  </button>
                </>
              ) : (
                <>
                  Prefer to meet in person?{' '}
                  <button
                    onClick={() => setFormData({ ...formData, meetingType: 'in_person' })}
                    className="underline text-blue-600 hover:text-blue-800"
                  >
                    See in-person availability
                  </button>
                </>
              )}
            </p>
          </>
        )}
      </div>
    </main>
  );
}
