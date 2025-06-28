import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const QUESTIONS: { [key: string]: string } = {
  q1: 'Have there been any recent changes to your personal or financial situation?',
  q2: 'Do you expect any significant events or expenses in the next 12–24 months?',
  q3: 'Has your attitude to investment risk changed?',
  q4: 'Is your current income level meeting your needs?',
  q5: 'Is there anything specific you’d like to discuss during your upcoming review?',
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<any>({});
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [customQuestion, setCustomQuestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchConfig = async () => {
      const rawQuery = window.location.search;
      const clientId = new URLSearchParams(rawQuery).get('client_id')?.trim();
      console.log('Raw query string:', rawQuery);
      console.log('Client ID:', clientId);

      if (!clientId) {
        setErrorMessage('Missing client ID');
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('review_configs')
        .select('*')
        .eq('client_id', clientId)
        .limit(1)
        .maybeSingle();

      console.log('Supabase response:', { data, error });

      if (error) {
        setErrorMessage('Error fetching data');
      } else if (!data) {
        setErrorMessage('No config found for this client');
      } else {
        setSelectedQuestions(data.selected_questions || []);
        if (data.custom_question) setCustomQuestion(data.custom_question);
      }

      setLoading(false);
    };

    fetchConfig();
  }, []);

  const handleAnswer = (answer: string) => {
    const currentKey = selectedQuestions[step - 1];
    setFormData({ ...formData, [currentKey]: answer });
    setStep(step + 1);
  };

  const handleMeetingType = (type: string) => {
    setFormData({ ...formData, meetingType: type });
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const currentKey = selectedQuestions[step - 1];

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </main>
    );
  }

  if (errorMessage) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl text-red-600 font-bold mb-2">{errorMessage}</h2>
          <p>Please check the client URL or try again later.</p>
        </div>
      </main>
    );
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
      <div className="bg-white bg-opacity-90 p-8 rounded-lg shadow-lg max-w-xl w-full text-center">
        {step === 0 && (
          <>
            <h1 className="text-3xl font-bold mb-4">Your Upcoming Review</h1>
            <p className="text-gray-700 mb-6">
              Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
            </p>
            <button
              onClick={() => setStep(1)}
              className="bg-orange-600 text-white py-2 px-6 rounded hover:bg-orange-700"
            >
              Start
            </button>
          </>
        )}

        {step > 0 && step <= selectedQuestions.length && (
          <>
            <h2 className="text-xl font-semibold mb-4">{QUESTIONS[currentKey]}</h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => handleAnswer('Yes')}
                className="bg-orange-600 text-white py-2 px-4 rounded hover:bg-orange-700"
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer('No')}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded hover:bg-gray-400"
              >
                No
              </button>
            </div>
            <button onClick={handleBack} className="text-sm text-blue-600 underline">
              Back
            </button>
          </>
        )}

        {step === selectedQuestions.length + 1 && customQuestion && (
          <>
            <h2 className="text-xl font-semibold mb-4">{customQuestion}</h2>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => handleAnswer('Yes')}
                className="bg-orange-600 text-white py-2 px-4 rounded hover:bg-orange-700"
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer('No')}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded hover:bg-gray-400"
              >
                No
              </button>
            </div>
            <button onClick={handleBack} className="text-sm text-blue-600 underline">
              Back
            </button>
          </>
        )}

        {step === selectedQuestions.length + (customQuestion ? 2 : 1) && (
          <>
            <h2 className="text-xl font-semibold mb-4">How would you like to meet?</h2>
            <div className="flex justify-center gap-4 mb-6">
              <button
                onClick={() => handleMeetingType('virtual')}
                className={`py-2 px-4 rounded ${formData.meetingType === 'virtual' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-800'}`}
              >
                Video Call
              </button>
              <button
                onClick={() => handleMeetingType('in_person')}
                className={`py-2 px-4 rounded ${formData.meetingType === 'in_person' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-800'}`}
              >
                In Person
              </button>
            </div>

            {formData.meetingType && (
              <>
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
                        onClick={() => handleMeetingType('virtual')}
                        className="underline text-blue-600 hover:text-blue-800"
                      >
                        Try a video call instead
                      </button>
                    </>
                  ) : (
                    <>
                      Prefer to meet in person?{' '}
                      <button
                        onClick={() => handleMeetingType('in_person')}
                        className="underline text-blue-600 hover:text-blue-800"
                      >
                        See in-person availability
                      </button>
                    </>
                  )}
                </p>
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}