// pages/index.tsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase';

type ReviewConfig = {
  selected_questions: string[];
  custom_question?: string;
};

export default function ReviewPortal() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<{ [key: string]: string }>({});
  const [questions, setQuestions] = useState<string[]>([]);
  const [customQuestion, setCustomQuestion] = useState<string | null>(null);
  const router = useRouter();

  const clientId = router.query.clientId as string;

  useEffect(() => {
    const fetchConfig = async () => {
      if (!clientId) return;
      const { data, error } = await supabase
        .from('clients')
        .select('selected_questions, custom_question')
        .eq('id', clientId)
        .single();

      if (error) {
        console.error('Error fetching config:', error);
        return;
      }

      if (data) {
        setQuestions(data.selected_questions || []);
        setCustomQuestion(data.custom_question || null);
      }
    };

    fetchConfig();
  }, [clientId]);

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const renderQuestion = (label: string, key: string) => (
    <div className="mb-6">
      <p className="font-medium mb-2">{label}</p>
      <div className="flex gap-4">
        <button
          className={`px-4 py-2 rounded ${formData[key] === 'No' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
          onClick={() => handleChange(key, 'No')}
        >
          No
        </button>
        <button
          className={`px-4 py-2 rounded ${formData[key] && formData[key] !== 'No' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
          onClick={() => handleChange(key, '')}
        >
          Yes
        </button>
      </div>
      {formData[key] !== 'No' && (
        <textarea
          className="w-full mt-2 p-2 border rounded"
          placeholder="Please specify"
          onChange={(e) => handleChange(key, e.target.value)}
        />
      )}
    </div>
  );

  const allQuestionsMap: { [key: string]: string } = {
    q1: 'Have there been any recent changes to your personal or financial situation?',
    q2: 'Do you expect any significant events or expenses in the next 12–24 months?',
    q3: 'Has your attitude to investment risk changed?',
    q4: 'Is your current income level meeting your needs?',
    q5: 'Is there anything specific you’d like to discuss during your upcoming review?',
  };

  const questionOrder = ['q1', 'q2', 'q3', 'q4', 'q5'];

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: 'url(/logo.png)',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: '1200px',
        backgroundColor: 'rgba(255,255,255,0.5)',
      }}
    >
      <div className="bg-white bg-opacity-50 rounded-xl shadow-lg p-8 max-w-2xl w-full">
        {step === 1 && (
          <>
            <h1 className="text-3xl font-bold mb-4 text-center">Your Upcoming Review</h1>
            <p className="mb-6 text-center text-gray-700">
              Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
            </p>
            <div className="flex justify-center">
              <button
                className="bg-orange-500 text-white px-6 py-2 rounded"
                onClick={() => setStep(2)}
              >
                Start
              </button>
            </div>
          </>
        )}

        {step >= 2 && step < 10 && (
          <>
            {questions.length > 0 &&
              step - 2 < questions.length &&
              renderQuestion(allQuestionsMap[questions[step - 2]], questions[step - 2])}

            {customQuestion && step === questions.length + 2 && (
              <div className="mb-6">
                <p className="font-medium mb-2">{customQuestion}</p>
                <textarea
                  className="w-full mt-2 p-2 border rounded"
                  placeholder="Type your response..."
                  onChange={(e) => handleChange('custom', e.target.value)}
                />
              </div>
            )}

            <div className="flex justify-between mt-4">
              <button
                className="px-4 py-2 rounded border"
                onClick={() => setStep((prev) => Math.max(1, prev - 1))}
              >
                Back
              </button>
              <button
                className="bg-orange-500 text-white px-4 py-2 rounded"
                onClick={() => setStep((prev) => prev + 1)}
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === 10 && (
          <>
            <p className="font-medium mb-4">How would you like to meet?</p>
            <div className="flex gap-4 justify-center mb-6">
              <button
                className={`px-4 py-2 rounded ${formData.meetingType === 'virtual' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
                onClick={() => handleChange('meetingType', 'virtual')}
              >
                Video Call
              </button>
              <button
                className={`px-4 py-2 rounded ${formData.meetingType === 'in_person' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
                onClick={() => handleChange('meetingType', 'in_person')}
              >
                In Person
              </button>
            </div>
            {formData.meetingType && (
              <div className="flex justify-center">
                <button
                  onClick={() => setStep(11)}
                  className="bg-orange-600 text-white px-6 py-2 rounded"
                >
                  Book Your Meeting
                </button>
              </div>
            )}
          </>
        )}

        {step === 11 && (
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
