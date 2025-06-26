// pages/index.tsx
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const QUESTIONS: { [key: string]: string } = {
  q1: "Are there any changes to your income or employment?",
  q2: "Have your savings goals changed?",
  q3: "Do you anticipate any major expenses this year?",
  q4: "Is your risk tolerance the same as last year?",
  q5: "Do you want to change your investment strategy?",
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [customQuestion, setCustomQuestion] = useState('');
  const [customAnswer, setCustomAnswer] = useState('');
  const [formData, setFormData] = useState({ meetingType: 'in_person', location: '' });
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
          if (data.custom_question) {
            setCustomQuestion(data.custom_question);
          }
        } else {
          console.error('Config fetch error:', error);
        }
      }
      setLoading(false);
    };

    fetchConfig();
  }, []);

  const handleAnswer = (value: string) => {
    const currentKey = selectedQuestions[step - 1];
    setAnswers({ ...answers, [currentKey]: value });
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const currentKey = selectedQuestions[step - 1];

  if (
    step > 0 &&
    step < 6 &&
    selectedQuestions.length === 0 &&
    !customQuestion &&
    loading
  ) {
    return <p className="text-center mt-10 text-lg">Loading questions...</p>;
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
      <div className="bg-white bg-opacity-90 p-8 rounded-lg shadow-md w-full max-w-xl">
        {step === 0 && (
  <>
    <h1 className="text-3xl font-bold mb-4 text-center">Your Annual Review with Adam</h1>
    <p className="text-gray-700 mb-6 text-center">
      Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
    </p>

    {loading ? (
      <p className="text-center text-sm text-gray-500">Loading your questions...</p>
    ) : (
      <div className="flex justify-center">
        <button
          onClick={() => setStep(1)}
          className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
          disabled={selectedQuestions.length === 0 && !customQuestion}
        >
          Start
        </button>
      </div>
    )}
  </>
)}

        {step > 0 && step <= selectedQuestions.length && (
          <>
            <h2 className="text-lg font-semibold mb-4">{QUESTIONS[currentKey]}</h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => handleAnswer('Yes')}
                className={`px-4 py-2 border rounded ${answers[currentKey] === 'Yes' ? 'bg-orange-500 text-white' : ''}`}
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer('No')}
                className={`px-4 py-2 border rounded ${answers[currentKey] === 'No' ? 'bg-orange-500 text-white' : ''}`}
              >
                No
              </button>
            </div>
            {answers[currentKey] === 'Yes' && (
              <input
                type="text"
                placeholder="Please specify..."
                className="w-full p-2 border rounded mb-4"
                onChange={(e) => setAnswers({ ...answers, [`${currentKey}_detail`]: e.target.value })}
              />
            )}
            <div className="flex justify-between">
              {step > 1 && (
                <button
                  onClick={handleBack}
                  className="text-gray-600 underline"
                >
                  Back
                </button>
              )}
              <button
                onClick={() => handleAnswer(answers[currentKey] || 'No')}
                className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 ml-auto"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === selectedQuestions.length + 1 && customQuestion && (
          <>
            <h2 className="text-lg font-semibold mb-4">{customQuestion}</h2>
            <input
              type="text"
              placeholder="Your answer"
              className="w-full p-2 border rounded mb-4"
              value={customAnswer}
              onChange={(e) => setCustomAnswer(e.target.value)}
            />
            <div className="flex justify-between">
              <button
                onClick={handleBack}
                className="text-gray-600 underline"
              >
                Back
              </button>
              <button
                onClick={() => setStep(step + 1)}
                className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === selectedQuestions.length + (customQuestion ? 2 : 1) && (
          <>
            <h2 className="text-lg font-semibold mb-4 text-center">How would you prefer to meet?</h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => setFormData({ ...formData, meetingType: 'in_person' })}
                className={`px-4 py-2 border rounded ${formData.meetingType === 'in_person' ? 'bg-orange-500 text-white' : ''}`}
              >
                In Person
              </button>
              <button
                onClick={() => setFormData({ ...formData, meetingType: 'virtual' })}
                className={`px-4 py-2 border rounded ${formData.meetingType === 'virtual' ? 'bg-orange-500 text-white' : ''}`}
              >
                Video Call
              </button>
            </div>

            {formData.meetingType === 'in_person' && (
              <>
                <h3 className="text-md font-medium mb-2 text-center">Choose a location:</h3>
                <div className="flex flex-col gap-2 mb-4">
                  {['My home address', 'Harvest Associates', 'Another Location'].map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setFormData({ ...formData, location: loc })}
                      className={`px-4 py-2 border rounded text-left ${formData.location === loc ? 'bg-orange-500 text-white' : ''}`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </>
            )}

            <div className="flex justify-center">
              <button
                onClick={() => setStep(step + 1)}
                className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === selectedQuestions.length + (customQuestion ? 3 : 2) && (
          <>
            <h2 className="text-xl font-semibold mb-2 text-center">Choose a time that works for you</h2>
            <iframe
              src={`https://cal.com/adamfraser/${formData.meetingType}`}
              className="w-full h-[700px] border-none"
              title="Booking"
            />

            {formData.meetingType === 'in_person' && (
              <p className="text-sm text-center mt-4">
                Don’t see a time that works?{' '}
                <button
                  onClick={() => setFormData({ ...formData, meetingType: 'virtual' })}
                  className="underline text-blue-600 hover:text-blue-800"
                >
                  Try a video call instead
                </button>
              </p>
            )}

            {formData.meetingType === 'virtual' && (
              <p className="text-sm text-center mt-4">
                Prefer to meet in person?{' '}
                <button
                  onClick={() => setFormData({ ...formData, meetingType: 'in_person' })}
                  className="underline text-blue-600 hover:text-blue-800"
                >
                  See in-person availability
                </button>
              </p>
            )}
          </>
        )}
      </div>
    </main>
  );
}
