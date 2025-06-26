// pages/index.tsx
import { useEffect, useState } from 'react';
import Head from 'next/head';
import { supabase } from '../lib/supabase';

const QUESTIONS: Record<string, string> = {
  q1: "Are you expecting any major changes in your finances this year?",
  q2: "Do you have any new goals you’d like to discuss?",
  q3: "Have your circumstances changed since we last spoke?",
  q4: "Do you need help understanding any part of your current plan?",
  q5: "Are you happy with how your investments are performing?",
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [customQuestion, setCustomQuestion] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    meetingType: 'in_person',
    location: 'Harvest Associates',
    customAnswer: '',
  });

  // 🧠 Load review config from Supabase based on URL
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
          console.error('Config fetch error:', error?.message);
          setSelectedQuestions([]);
        }
      }
    };

    fetchConfig();
  }, []);

  const currentKey = selectedQuestions[step - 1];

  const handleAnswer = (value: string) => {
    setAnswers(prev => ({ ...prev, [currentKey]: value }));
  };

  const isLastQuestion = step === selectedQuestions.length + (customQuestion ? 1 : 0);

  return (
    <>
      <Head>
        <title>Your Review</title>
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
        <div className="bg-white bg-opacity-80 p-8 rounded-lg shadow-md w-full max-w-xl text-center">
          {step === 0 && (
            <>
              <h1 className="text-3xl font-bold mb-4">Your Upcoming Review</h1>
              <p className="text-gray-700 mb-6">
                Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
              </p>
              <button
                onClick={() => setStep(1)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded"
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
                  className={`px-4 py-2 rounded ${
                    answers[currentKey] === 'Yes'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                  onClick={() => handleAnswer('Yes')}
                >
                  Yes
                </button>
                <button
                  className={`px-4 py-2 rounded ${
                    answers[currentKey] === 'No'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                  onClick={() => handleAnswer('No')}
                >
                  No
                </button>
              </div>
              {answers[currentKey] === 'Yes' && (
                <textarea
                  placeholder="Please specify..."
                  className="w-full border rounded px-3 py-2 mb-4"
                  onChange={(e) => setAnswers(prev => ({ ...prev, [`${currentKey}_details`]: e.target.value }))}
                />
              )}
              <div className="flex justify-between">
                <button
                  onClick={() => setStep(prev => prev - 1)}
                  className="bg-gray-300 px-4 py-2 rounded"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(prev => prev + 1)}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded"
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
                placeholder="Type your answer..."
                className="w-full border rounded px-3 py-2 mb-4"
                onChange={(e) =>
                  setFormData({ ...formData, customAnswer: e.target.value })
                }
              />
              <div className="flex justify-between">
                <button
                  onClick={() => setStep(prev => prev - 1)}
                  className="bg-gray-300 px-4 py-2 rounded"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(prev => prev + 1)}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded"
                >
                  Next
                </button>
              </div>
            </>
          )}

          {step === selectedQuestions.length + (customQuestion ? 2 : 1) && (
            <>
              <h2 className="text-xl font-semibold mb-4">How would you prefer to meet?</h2>
              <div className="flex justify-center gap-4 mb-4">
                <button
                  className={`px-4 py-2 rounded ${
                    formData.meetingType === 'in_person'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                  onClick={() =>
                    setFormData({ ...formData, meetingType: 'in_person' })
                  }
                >
                  In Person
                </button>
                <button
                  className={`px-4 py-2 rounded ${
                    formData.meetingType === 'virtual'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                  onClick={() =>
                    setFormData({ ...formData, meetingType: 'virtual' })
                  }
                >
                  Video Call
                </button>
              </div>

              {formData.meetingType === 'in_person' && (
                <div className="mb-4">
                  <h3 className="font-medium mb-2">Where would you like to meet?</h3>
                  {['My Home Address', 'Harvest Associates', 'Another Location (specify in notes)'].map(location => (
                    <button
                      key={location}
                      onClick={() => setFormData({ ...formData, location })}
                      className={`block w-full mb-2 px-4 py-2 rounded ${
                        formData.location === location
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-200 text-gray-800'
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(prev => prev - 1)}
                  className="bg-gray-300 px-4 py-2 rounded"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(prev => prev + 1)}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded"
                >
                  Next
                </button>
              </div>
            </>
          )}

          {step === selectedQuestions.length + (customQuestion ? 3 : 2) && (
            <>
              <h2 className="text-xl font-semibold mb-2">Choose a time that works for you</h2>

              <iframe
                src={`https://cal.com/adamfraser/${formData.meetingType}`}
                className="w-full h-[700px] border-none"
                title="Booking"
              />

              {formData.meetingType === 'in_person' && (
                <p className="text-sm text-center mt-4">
                  Don’t see a time that works?{' '}
                  <button
                    onClick={() =>
                      setFormData({ ...formData, meetingType: 'virtual' })
                    }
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
                    onClick={() =>
                      setFormData({ ...formData, meetingType: 'in_person' })
                    }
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
    </>
  );
}
