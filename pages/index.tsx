import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const QUESTIONS: { [key: string]: string } = {
  q1: 'Have there been any changes to your income or employment status?',
  q2: 'Have your financial goals or priorities changed recently?',
  q3: 'Have there been any changes to your family or dependents?',
  q4: 'Do you have any new concerns or areas you’d like to discuss?',
  q5: 'Would you like to review your protection or insurance plans?',
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [selectedQuestions, setSelectedQuestions] = useState<string[] | null>(null);
  const [customQuestion, setCustomQuestion] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    meetingType: 'in_person',
    location: '',
  });

  // Fetch config from Supabase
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
  console.log("Supabase Config:", data);

  if (Array.isArray(data.selected_questions)) {
    setSelectedQuestions(data.selected_questions);
  } else {
    console.warn("selected_questions is not an array", data.selected_questions);
    setSelectedQuestions([]);
  }

  if (data.custom_question) {
    setCustomQuestion(data.custom_question);
  }
}

          if (data.custom_question) {
            setCustomQuestion(data.custom_question);
          }
        } else {
          console.error('Config fetch error:', error);
          setSelectedQuestions([]);
        }
      }
    };

    fetchConfig();
  }, []);

  const handleAnswer = (answer: string) => {
    const currentKey = selectedQuestions?.[step - 1];
    if (currentKey) {
      setAnswers(prev => ({ ...prev, [currentKey]: answer }));
    }
    setStep(prev => prev + 1);
  };

  const renderQuestion = () => {
    const currentKey = selectedQuestions?.[step - 1];
    return currentKey ? QUESTIONS[currentKey] : '';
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
      <div className="max-w-2xl w-full bg-white bg-opacity-90 p-8 rounded-lg shadow-lg">
        {selectedQuestions === null ? (
          <p className="text-center">Loading...</p>
        ) : (
          <>
            {step === 0 && (
              <>
                <h1 className="text-3xl font-bold mb-4 text-center">Your Annual Review with Adam</h1>
                <p className="text-gray-700 mb-6 text-center">
                  Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
                </p>
                <div className="flex justify-center">
                  <button
                    className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
                    onClick={() => setStep(1)}
                  >
                    Start
                  </button>
                </div>
              </>
            )}

            {step > 0 && step <= (selectedQuestions?.length || 0) && (
              <>
                <h2 className="text-lg font-semibold mb-4 text-center">{renderQuestion()}</h2>
                <div className="flex justify-center gap-4 mb-4">
                  <button
                    onClick={() => handleAnswer('Yes')}
                    className={`px-6 py-2 rounded ${answers[selectedQuestions![step - 1]] === 'Yes'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => handleAnswer('No')}
                    className={`px-6 py-2 rounded ${answers[selectedQuestions![step - 1]] === 'No'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200'
                    }`}
                  >
                    No
                  </button>
                </div>
                <div className="flex justify-between">
                  <button
                    onClick={() => setStep(prev => prev - 1)}
                    className="text-sm underline text-gray-500"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => handleAnswer(answers[selectedQuestions![step - 1]] || '')}
                    className="text-sm underline text-blue-600"
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {step === (selectedQuestions?.length || 0) + 1 && customQuestion && (
              <>
                <h2 className="text-lg font-semibold mb-4 text-center">{customQuestion}</h2>
                <textarea
                  className="w-full border rounded p-2 mb-4"
                  onChange={(e) => setAnswers(prev => ({ ...prev, custom: e.target.value }))}
                />
                <div className="flex justify-between">
                  <button
                    onClick={() => setStep(prev => prev - 1)}
                    className="text-sm underline text-gray-500"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(prev => prev + 1)}
                    className="text-sm underline text-blue-600"
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {step === (selectedQuestions?.length || 0) + (customQuestion ? 2 : 1) && (
              <>
                <h2 className="text-xl font-semibold mb-2 text-center">How would you prefer to meet?</h2>
                <div className="flex justify-center gap-4 mb-4">
                  <button
                    onClick={() => setFormData({ ...formData, meetingType: 'in_person' })}
                    className={`px-6 py-2 rounded ${formData.meetingType === 'in_person'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200'
                    }`}
                  >
                    In Person
                  </button>
                  <button
                    onClick={() => setFormData({ ...formData, meetingType: 'virtual' })}
                    className={`px-6 py-2 rounded ${formData.meetingType === 'virtual'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200'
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
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}
