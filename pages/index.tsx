import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const questionBank: Record<string, string> = {
  changes: 'Have there been any recent changes to your personal or financial situation?',
  events: 'Do you expect any significant events or expenses in the next 12–24 months?',
  risk: 'Has your attitude to investment risk changed?',
  income: 'Is your current income level meeting your needs?',
  topics: 'Is there anything specific you’d like to discuss during your upcoming review?'
};

export default function ReviewPortal() {
  const [step, setStep] = useState(1);
  const [questionsToShow, setQuestionsToShow] = useState<string[]>([]);
  const [customQuestion, setCustomQuestion] = useState('');
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [meetingType, setMeetingType] = useState('');
  const [loading, setLoading] = useState(true);

  // Load config for a test client
  useEffect(() => {
    const fetchConfig = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('review_configs')
        .select('*')
        .eq('adviser_id', 'adamfraser')
        .eq('client_id', 'demo-client-1')
        .single();

      if (error) {
        console.error('Error loading config:', error.message);
        setLoading(false);
        return;
      }

      setQuestionsToShow(data.selected_questions || []);
      setCustomQuestion(data.custom_question || '');
      setLoading(false);
    };

    fetchConfig();
  }, []);

  const handleChange = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const allQuestions = [...questionsToShow];
  if (customQuestion) allQuestions.push('custom');

  if (loading) {
    return <p className="text-center mt-10">Loading review form...</p>;
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4 relative overflow-hidden">
      <img
        src="/logo.png"
        alt="Logo"
        className="absolute opacity-50 w-[800px] max-w-[90%] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
      />

      <div className="bg-white bg-opacity-90 shadow-xl rounded-xl p-8 w-full max-w-2xl relative z-10">
        {step === 1 && (
          <>
            <h1 className="text-3xl font-bold mb-4 text-center">Your Upcoming Review</h1>
            <p className="mb-6 text-center text-gray-700">
              Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
            </p>
            <div className="text-center">
              <button
                onClick={() => setStep(2)}
                className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded"
              >
                Start
              </button>
            </div>
          </>
        )}

        {step > 1 && step <= allQuestions.length + 1 && (
          <>
            <label className="block font-medium mb-2">
              {allQuestions[step - 2] === 'custom'
                ? customQuestion
                : questionBank[allQuestions[step - 2]]}
            </label>
            <textarea
              className="w-full border rounded p-2 mb-4"
              placeholder="Your response..."
              onChange={e => handleChange(allQuestions[step - 2], e.target.value)}
            />
            <div className="flex justify-between">
              <button
                onClick={() => setStep(prev => prev - 1)}
                className="text-gray-600 underline"
              >
                Back
              </button>
              <button
                onClick={() => setStep(prev => prev + 1)}
                className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === allQuestions.length + 2 && (
          <>
            <label className="block font-medium mb-2">How would you like to meet?</label>
            <div className="flex space-x-4 mb-4">
              <button
                onClick={() => setMeetingType('virtual')}
                className={`px-4 py-2 border rounded ${meetingType === 'virtual' ? 'bg-orange-600 text-white' : ''}`}
              >
                Video Call
              </button>
              <button
                onClick={() => setMeetingType('in_person')}
                className={`px-4 py-2 border rounded ${meetingType === 'in_person' ? 'bg-orange-600 text-white' : ''}`}
              >
                In Person
              </button>
            </div>
            {meetingType && (
              <button
                onClick={() => setStep(step + 1)}
                className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded w-full"
              >
                Book Your Meeting
              </button>
            )}
          </>
        )}

        {step === allQuestions.length + 3 && (
          <>
            <h2 className="text-xl font-semibold mb-2 text-center">Choose a time that works for you</h2>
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
