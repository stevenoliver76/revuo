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
  const [error, setError] = useState<string | null>(null);

  const submitResponses = async () => {
  try {
    await fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: 'YOUR_EMAIL_HERE', // replace with your email for now
        clientName: 'Client',  // optional dynamic name
        meetingType: formData.meetingType,
        responses: formData,
      }),
    });
  } catch (err) {
    console.error('Failed to notify adviser:', err);
  }
};

const submitResponses = async () => {
  const clientId = new URLSearchParams(window.location.search).get('client_id')?.trim();

  if (!clientId) return;

  const { error } = await supabase.from('review_responses').insert([
    {
      client_id: clientId,
      responses: formData,
      custom_response: formData.customResponse || null,
      meeting_type: formData.meetingType || null,
    },
  ]);

  if (error) {
    console.error('❌ Error submitting responses:', error.message);
  } else {
    console.log('✅ Responses submitted!');
  }
};

useEffect(() => {
  const fetchConfig = async () => {
    const rawQuery = window.location.search;
    const clientId = new URLSearchParams(rawQuery).get('client_id')?.trim();
    console.log('Raw query string:', rawQuery);
    console.log('Client ID:', clientId);

    if (clientId) {
      const { data, error } = await supabase
        .from('review_configs')
        .select('*')
        .eq('client_id', clientId)
        .maybeSingle();

      console.log('✅ Supabase response:', data);

      if (data) {
        setSelectedQuestions(data.selected_questions || []);
        if (data.custom_question) {
          setCustomQuestion(data.custom_question);
        }
      } else {
        console.warn('⚠️ No config found for this client.');
        setError('No config found for this client');
      }
    }

    setLoading(false);
  };

  fetchConfig();
}, []);

useEffect(() => {
  if (formData.meetingType) {
    submitResponses();
  }
}, [formData.meetingType]);

useEffect(() => {
  if (formData.meetingType) {
    submitResponses();
  }
}, [formData.meetingType]);

  const currentKey = selectedQuestions[step - 1];

  const handleAnswer = (answer: string) => {
    setFormData({ ...formData, [currentKey]: answer });
  };

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleMeetingType = (type: string) => {
    setFormData({ ...formData, meetingType: type });
  };

  if (loading) return <div className="text-center p-10">Loading...</div>;
  if (error) return <div className="text-center p-10 text-red-600">{error}</div>;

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
              {['Yes', 'No'].map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className={`py-2 px-4 rounded ${
                    formData[currentKey] === option
                      ? 'bg-orange-600 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            {formData[currentKey] === 'Yes' && (
              <textarea
                className="w-full p-2 border rounded mb-4"
                placeholder="Add more detail (optional)"
                value={formData[`${currentKey}_detail`] || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    [`${currentKey}_detail`]: e.target.value,
                  })
                }
              />
            )}

            <div className="flex justify-between mt-4">
              <button
                onClick={handleBack}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded hover:bg-gray-400"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                className="bg-orange-600 text-white py-2 px-4 rounded hover:bg-orange-700 disabled:opacity-50"
                disabled={!formData[currentKey]}
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === selectedQuestions.length + 1 && customQuestion && (
          <>
            <h2 className="text-xl font-semibold mb-4">{customQuestion}</h2>
            <textarea
              onChange={(e) => setFormData({ ...formData, customResponse: e.target.value })}
              className="w-full p-2 border rounded mt-2"
              placeholder="Your response"
            />
            <div className="flex justify-between mt-4">
              <button
                onClick={handleBack}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded hover:bg-gray-400"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                className="bg-orange-600 text-white py-2 px-4 rounded hover:bg-orange-700"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === selectedQuestions.length + (customQuestion ? 2 : 1) && (
          <>
            <h2 className="text-xl font-semibold mb-4">How would you like to meet?</h2>
            <div className="flex justify-center gap-4 mb-6">
              {['virtual', 'in_person'].map((type) => (
                <button
                  key={type}
                  onClick={() => handleMeetingType(type)}
                  className={`py-2 px-4 rounded ${
                    formData.meetingType === type
                      ? 'bg-orange-600 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  {type === 'virtual' ? 'Video Call' : 'In Person'}
                </button>
              ))}
            </div>

                {formData.meetingType === 'in_person' && (
      <div className="mt-4 text-left">
        <label className="block font-medium mb-2">Where would you like to meet?</label>
        <select
          className="w-full p-2 border rounded"
          value={formData.location || ''}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
        >
          <option value="">Select a location</option>
          <option value="Office">Office</option>
          <option value="Home Visit">Home Visit</option>
          <option value="Other">Other</option>
        </select>

        {formData.location === 'Other' && (
          <input
            type="text"
            className="w-full p-2 border rounded mt-2"
            placeholder="Please specify"
            value={formData.customLocationNote || ''}
            onChange={(e) =>
              setFormData({ ...formData, customLocationNote: e.target.value })
            }
          />
        )}
      </div>
    )}

            {formData.meetingType && (
              <>
                <iframe
                  src={`https://cal.com/adamfraser/${formData.meetingType}`}
                  className="w-full h-[700px] border-none"
                  title="Booking"
                  onLoad={() => {
                    //Delay to ensure meetingType is set
                    setTimeout (() => {
                      submitResponses();
                    }, 1000); // waits 1 second before submitting
                    }}
                />

                <p className="text-sm text-center mt-4">
                  {formData.meetingType === 'in_person'
                    ? "Don’t see a time that works? "
                    : "Prefer to meet in person? "}
                  <button
                    onClick={() =>
                      handleMeetingType(
                        formData.meetingType === 'in_person' ? 'virtual' : 'in_person'
                      )
                    }
                    className="underline text-blue-600 hover:text-blue-800"
                  >
                    {formData.meetingType === 'in_person'
                      ? 'Try a video call instead'
                      : 'See in-person availability'}
                  </button>
                </p>
              </>
            )}
          </>
        )}
      </div>
      <button
  onClick={async () => {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: 'adz_f777@hotmail.com',
        subject: 'Test Email from My Review Portal',
        html: '<p>This is a test email sent from Resend.</p>',
      }),
    });

    const result = await res.json();
    console.log('Email result:', result);
  }}
  className="mt-8 bg-blue-600 text-white px-4 py-2 rounded"
>
  Send Test Email
</button>
    </main>
  );
}

