import { useState } from 'react';

export default function Home() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    q1: '',
    q2: '',
    q5: '',
    meetingType: ''
  });

  const handleChange = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <main className="min-h-screen bg-white bg-opacity-80 flex flex-col justify-center items-center relative text-center p-4 overflow-hidden">
      <img
        src="/logo.png"
        alt="Logo"
        className="absolute opacity-40 max-w-[80%] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />
      <div className="bg-white bg-opacity-90 p-6 rounded shadow-md w-full max-w-xl z-10">
        {step === 1 && (
          <>
            <h1 className="text-3xl font-bold mb-4">Your Upcoming Review with Adam</h1>
            <p className="text-gray-700 mb-6">
              Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
            </p>
            <button
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
              onClick={() => setStep(2)}
            >
              Start
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <label className="block font-medium mb-2">
              Have there been any recent changes to your personal or financial situation?
            </label>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => handleChange('q1', 'No')}
                className={`px-4 py-2 rounded ${formData.q1 === 'No' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
              >
                No
              </button>
              <button
                onClick={() => handleChange('q1', 'Yes')}
                className={`px-4 py-2 rounded ${formData.q1 === 'Yes' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
              >
                Yes
              </button>
            </div>
            {formData.q1 === 'Yes' && (
              <textarea
                className="w-full border rounded p-2 mb-4"
                placeholder="Please specify..."
                onChange={e => handleChange('q1', e.target.value)}
              />
            )}
            <div className="flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="text-sm text-gray-500 underline hover:text-gray-700"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <label className="block font-medium mb-2">
              Do you expect any significant events or expenses in the next 12–24 months?
            </label>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => handleChange('q2', 'No')}
                className={`px-4 py-2 rounded ${formData.q2 === 'No' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
              >
                No
              </button>
              <button
                onClick={() => handleChange('q2', 'Yes')}
                className={`px-4 py-2 rounded ${formData.q2 === 'Yes' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
              >
                Yes
              </button>
            </div>
            {formData.q2 === 'Yes' && (
              <textarea
                className="w-full border rounded p-2 mb-4"
                placeholder="Please specify..."
                onChange={e => handleChange('q2', e.target.value)}
              />
            )}
            <div className="flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="text-sm text-gray-500 underline hover:text-gray-700"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <label className="block font-medium mb-2">
              Is there anything specific you’d like to discuss during your upcoming review?
            </label>
            <textarea
              className="w-full border rounded p-2 mb-4"
              placeholder="This helps us prepare and tailor the meeting"
              onChange={e => handleChange('q5', e.target.value)}
            />
            <div className="flex justify-between">
              <button
                onClick={() => setStep(3)}
                className="text-sm text-gray-500 underline hover:text-gray-700"
              >
                Back
              </button>
              <button
                onClick={() => setStep(5)}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <label className="block font-medium mb-2">How would you like to meet?</label>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => handleChange('meetingType', 'virtual')}
                className={`px-4 py-2 rounded ${formData.meetingType === 'virtual' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
              >
                Video Call
              </button>
              <button
                onClick={() => handleChange('meetingType', 'in_person')}
                className={`px-4 py-2 rounded ${formData.meetingType === 'in_person' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
              >
                In Person
              </button>
            </div>
            <div className="flex justify-between">
              <button
                onClick={() => setStep(4)}
                className="text-sm text-gray-500 underline hover:text-gray-700"
              >
                Back
              </button>
              {formData.meetingType && (
                <button
                  onClick={() => setStep(6)}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
                >
                  Book Your Meeting
                </button>
              )}
            </div>
          </>
        )}

        {step === 6 && (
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

            <div className="flex justify-center mt-4">
              <button
                onClick={() => setStep(5)}
                className="text-sm text-gray-500 underline hover:text-gray-700"
              >
                Back
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
