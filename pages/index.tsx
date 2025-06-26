import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const QUESTIONS: { [key: string]: string } = {
  q1: 'Have there been any major changes in your financial situation over the past year?',
  q2: 'Do you feel confident about your current investment strategy?',
  q3: 'Are there any specific financial goals you’d like to focus on in the next 12 months?',
  q4: 'Would you like to review or update your retirement plans?',
  q5: 'Are there any big expenses or life events coming up we should plan for?',
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<{ [key: string]: string }>({});
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [customQuestion, setCustomQuestion] = useState('');
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});

  useEffect(() => {
  const fetchConfig = async () => {
    const clientId = new URLSearchParams(window.location.search).get('client_id');
    console.log('Client ID:', clientId);

    if (clientId) {
      const { data, error } = await supabase
        .from('review_configs')
        .select('*')
        .eq('client_id', clientId)
        .limit(1)
        .maybeSingle();

      console.log('Fetched config:', data);

      if (data) {
        setSelectedQuestions(data.selected_questions || []);
        if (data.custom_question) {
          setCustomQuestion(data.custom_question);
        }
      } else if (error) {
        console.error('Config fetch error:', error.message);
      }
    }
  };

  fetchConfig();
}, []);

  fetchConfig();
}, []);

    fetchConfig();
  }, []);

  const currentKey = selectedQuestions[step - 1];

  const handleAnswer = (value: string) => {
    setAnswers(prev => ({ ...prev, [currentKey]: value }));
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
      <div className="max-w-xl w-full bg-white/80 p-8 rounded-lg shadow-md text-center">
        {step === 0 && (
          <>
            <h1 className="text-3xl font-bold mb-4">Your Upcoming Review</h1>
            <p className="text-gray-700 mb-6">
              Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
            </p>
            <button
              onClick={() => setStep(1)}
              className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition"
            >
              Start
            </button>
          </>
        )}

        {step > 0 && step <= selectedQuestions.length && (
          <>
            <h2 className="text-lg font-semibold mb-4">{QUESTIONS[currentKey]}</h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => handleAnswer('Yes')}
                className={`px-4 py-2 rounded border ${
                  answers[currentKey] === 'Yes' ? 'bg-orange-500 text-white' : 'bg-white'
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer('No')}
                className={`px-4 py-2 rounded border ${
                  answers[currentKey] === 'No' ? 'bg-orange-500 text-white' : 'bg-white'
                }`}
              >
                No
              </button>
            </div>

            {answers[currentKey] === 'Yes' && (
              <textarea
                className="w-full p-2 border rounded mb-4"
                placeholder="Please specify"
                onChange={e => setFormData(prev => ({ ...prev, [currentKey]: e.target.value }))}
              />
            )}

            <div className="flex justify-between">
              <button
                onClick={() => setStep(prev => prev - 1)}
                className="text-gray-600 underline"
              >
                Back
              </button>
              <button
                onClick={() => setStep(prev => prev + 1)}
                className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === selectedQuestions.length + 1 && (
          <>
            <h2 className="text-xl font-semibold mb-2">How would you prefer to meet?</h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => setFormData(prev => ({ ...prev, meetingType: 'in_person' }))}
                className={`px-4 py-2 rounded border ${
                  formData.meetingType === 'in_person' ? 'bg-orange-500 text-white' : 'bg-white'
                }`}
              >
                In Person
              </button>
              <button
                onClick={() => setFormData(prev => ({ ...prev, meetingType: 'virtual' }))}
                className={`px-4 py-2 rounded border ${
                  formData.meetingType === 'virtual' ? 'bg-orange-500 text-white' : 'bg-white'
                }`}
              >
                Video Call
              </button>
            </div>

            <iframe
              src={`https://cal.com/adamfraser/${formData.meetingType}`}
              className="w-full h-[700px] border-none"
              title="Booking"
            />

            {formData.meetingType === 'in_person' && (
              <p className="text-sm text-center mt-4">
                Don’t see a time that works?{' '}
                <button
                  onClick={() => setFormData(prev => ({ ...prev, meetingType: 'virtual' }))}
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
                  onClick={() => setFormData(prev => ({ ...prev, meetingType: 'in_person' }))}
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
