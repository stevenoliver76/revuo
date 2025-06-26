// pages/index.tsx

import { useEffect, useState } from 'react';
import Head from 'next/head';
import { supabase } from '../lib/supabase';

const QUESTIONS: Record<string, string> = {
  q1: 'Do you have any changes in income or expenses?',
  q2: 'Have your financial goals changed?',
  q3: 'Do you expect any large purchases soon?',
  q4: 'Would you like to discuss your retirement plan?',
  q5: 'Are there any dependents you’re supporting financially?',
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<any>({});
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [customQuestion, setCustomQuestion] = useState('');
  const [customAnswer, setCustomAnswer] = useState('');
  const [location, setLocation] = useState('');
  const [meetingType, setMeetingType] = useState('');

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
    };

    fetchConfig();
  }, []);

  const handleAnswer = (value: string) => {
    const currentKey = selectedQuestions[step - 1];
    setAnswers({ ...answers, [currentKey]: value });
  };

  const handleNext = () => {
    if (step <= selectedQuestions.length) {
      setStep(step + 1);
    } else if (customQuestion && step === selectedQuestions.length + 1) {
      setStep(step + 1);
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  return (
    <>
      <Head>
        <title>Review Booking</title>
      </Head>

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
        <div className="bg-white bg-opacity-90 p-8 rounded shadow-lg w-full max-w-xl">
          {step === 0 && (
            <>
              <h1 className="text-3xl font-bold mb-4 text-center">Your Upcoming Review</h1>
              <p className="text-gray-700 mb-6 text-center">
                Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
              </p>
              <div className="flex justify-center">
                <button
                  onClick={() => setStep(1)}
                  className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
                >
                  Start
                </button>
              </div>
            </>
          )}

          {step > 0 && step <= selectedQuestions.length && (
            <>
              <h2 className="text-lg font-semibold mb-4">{QUESTIONS[selectedQuestions[step - 1]]}</h2>
              <div className="flex justify-center gap-4 mb-4">
                {['Yes', 'No'].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    className={`px-4 py-2 rounded border ${
                      answers[selectedQuestions[step - 1]] === option
                        ? 'bg-orange-500 text-white'
                        : 'bg-white text-gray-700 border-gray-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              {answers[selectedQuestions[step - 1]] === 'Yes' && (
                <textarea
                  placeholder="Please specify"
                  className="w-full p-2 border border-gray-300 rounded mb-4"
                  onChange={(e) =>
                    setAnswers({
                      ...answers,
                      [`${selectedQuestions[step - 1]}_detail`]: e.target.value,
                    })
                  }
                />
              )}
              <div className="flex justify-between">
                <button onClick={handleBack} className="text-sm text-gray-600">
                  Back
                </button>
                <button onClick={handleNext} className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
                  Next
                </button>
              </div>
            </>
          )}

          {customQuestion && step === selectedQuestions.length + 1 && (
            <>
              <h2 className="text-lg font-semibold mb-4">{customQuestion}</h2>
              <textarea
                placeholder="Your answer"
                className="w-full p-2 border border-gray-300 rounded mb-4"
                onChange={(e) => setCustomAnswer(e.target.value)}
              />
              <div className="flex justify-between">
                <button onClick={handleBack} className="text-sm text-gray-600">
                  Back
                </button>
                <button onClick={handleNext} className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
                  Next
                </button>
              </div>
            </>
          )}

          {step === selectedQuestions.length + (customQuestion ? 2 : 1) && (
            <>
              <h2 className="text-lg font-semibold mb-4 text-center">Where would you prefer to meet?</h2>
              <div className="flex flex-col gap-3 mb-4">
                {['My home address', 'Harvest Associates', 'Another location (specify below)'].map((loc) => (
                  <button
                    key={loc}
                    onClick={() => setLocation(loc)}
                    className={`px-4 py-2 rounded border ${
                      location === loc ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 border-gray-300'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
              {location === 'Another location (specify below)' && (
                <input
                  type="text"
                  placeholder="Enter location"
                  className="w-full p-2 border border-gray-300 rounded mb-4"
                  onChange={(e) => setFormData({ ...formData, locationDetails: e.target.value })}
                />
              )}
              <div className="flex justify-between">
                <button onClick={handleBack} className="text-sm text-gray-600">
                  Back
                </button>
                <button onClick={handleNext} className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
                  Next
                </button>
              </div>
            </>
          )}

          {step === selectedQuestions.length + (customQuestion ? 3 : 2) && (
            <>
              <h2 className="text-xl font-semibold mb-2 text-center">Choose a time that works for you</h2>
              <iframe
                src={`https://cal.com/adamfraser/${location === 'My home address' || location === 'Harvest Associates' ? 'in_person' : 'virtual'}`}
                className="w-full h-[700px] border-none"
                title="Booking"
              />
              <p className="text-sm text-center mt-4">
                {location === 'My home address' || location === 'Harvest Associates' ? (
                  <>
                    Don’t see a time that works?{' '}
                    <button
                      onClick={() => setLocation('Another location (specify below)')}
                      className="underline text-blue-600 hover:text-blue-800"
                    >
                      Try a video call instead
                    </button>
                  </>
                ) : (
                  <>
                    Prefer to meet in person?{' '}
                    <button
                      onClick={() => setLocation('My home address')}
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
    </>
  );
}
