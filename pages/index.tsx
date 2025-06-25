// pages/index.tsx

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { supabase } from '../lib/supabase';
import { useEffect } from 'react';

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

const QUESTIONS: Record<string, string> = {
  q1: 'Have there been any major changes in your income or expenses?',
  q2: 'Have you made or are you planning any large purchases?',
  q3: 'Has your risk tolerance changed since our last meeting?',
  q4: 'Do you have any new financial goals or priorities?',
  q5: 'Would you like to discuss estate or tax planning?',
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [customQuestion, setCustomQuestion] = useState<string | null>(null);
  const [meetingType, setMeetingType] = useState<'in_person' | 'virtual'>('in_person');
  const [location, setLocation] = useState<string>('');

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

  const handleAnswer = (answer: string) => {
    const currentKey =
      selectedQuestions[step - 1] || (step === selectedQuestions.length + 1 ? 'custom' : null);
    if (currentKey) {
      setFormData({ ...formData, [currentKey]: answer });
    }
    setStep(step + 1);
  };

  const handleBack = () => setStep(step - 1);

  const currentKey =
    step > 0 && step <= selectedQuestions.length
      ? selectedQuestions[step - 1]
      : step === selectedQuestions.length + 1 && customQuestion
      ? 'custom'
      : null;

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
      <div className="bg-white bg-opacity-80 p-8 rounded shadow-md max-w-xl w-full">
        {step === 0 && (
          <>
            <h1 className="text-3xl font-bold mb-4 text-center">Your Upcoming Review</h1>
            <p className="text-gray-700 mb-6 text-center">
              Let’s help you get it booked — but first, a couple of quick questions to tailor your
              meeting.
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => setStep(1)}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
              >
                Start
              </button>
            </div>
          </>
        )}

        {currentKey && (
          <>
            <h2 className="text-lg font-semibold mb-4">
              {currentKey === 'custom' ? customQuestion : QUESTIONS[currentKey]}
            </h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => handleAnswer('Yes')}
                className={`py-2 px-6 rounded border ${
                  formData[currentKey] === 'Yes'
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-800'
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer('No')}
                className={`py-2 px-6 rounded border ${
                  formData[currentKey] === 'No'
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-800'
                }`}
              >
                No
              </button>
            </div>

            {formData[currentKey] === 'Yes' && (
              <textarea
                placeholder="Please specify..."
                className="w-full p-2 border rounded mb-4"
                value={formData[`${currentKey}_details`] || ''}
                onChange={(e) =>
                  setFormData({ ...formData, [`${currentKey}_details`]: e.target.value })
                }
              />
            )}

            <div className="flex justify-between">
              <button
                onClick={handleBack}
                className="bg-gray-300 hover:bg-gray-400 text-black font-semibold py-2 px-4 rounded"
              >
                Back
              </button>
              <button
                onClick={() => handleAnswer(formData[currentKey] || 'No')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === selectedQuestions.length + (customQuestion ? 2 : 1) && (
          <>
            <h2 className="text-xl font-semibold mb-4 text-center">
              How would you prefer to meet?
            </h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                className={`py-2 px-6 rounded border ${
                  meetingType === 'in_person'
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-800'
                }`}
                onClick={() => setMeetingType('in_person')}
              >
                In Person
              </button>
              <button
                className={`py-2 px-6 rounded border ${
                  meetingType === 'virtual'
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-800'
                }`}
                onClick={() => setMeetingType('virtual')}
              >
                Video Call
              </button>
            </div>

            {meetingType === 'in_person' && (
              <>
                <div className="mb-4">
                  <label className="block font-medium mb-2 text-center">Select a location:</label>
                  <div className="flex flex-col items-center space-y-2">
                    {['My Home Address', 'Harvest Associates', 'Other (specify in notes)'].map(
                      (loc) => (
                        <button
                          key={loc}
                          onClick={() => setLocation(loc)}
                          className={`w-full max-w-sm py-2 px-4 border rounded ${
                            location === loc ? 'bg-orange-500 text-white' : 'bg-white text-gray-800'
                          }`}
                        >
                          {loc}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </>
            )}

            <iframe
              src={`https://cal.com/adamfraser/${meetingType}`}
              className="w-full h-[700px] border-none"
              title="Booking"
            />

            <p className="text-sm text-center mt-4">
              {meetingType === 'in_person' ? (
                <>
                  Don’t see a time that works?{' '}
                  <button
                    onClick={() => setMeetingType('virtual')}
                    className="underline text-blue-600 hover:text-blue-800"
                  >
                    Try a video call instead
                  </button>
                </>
              ) : (
                <>
                  Prefer to meet in person?{' '}
                  <button
                    onClick={() => setMeetingType('in_person')}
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
