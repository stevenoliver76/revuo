import { useState } from 'react';

export default function Home() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    q1: '',
    q2: '',
    q5: '',
    meetingType: '',
    location: '',
    customLocationNote: ''
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-xl w-full space-y-6">

        {/* Step 1 */}
        {step === 1 && (
          <>
            <h1 className="text-3xl font-bold text-center">Your Upcoming Review</h1>
            <p className="text-center text-gray-600">Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.</p>
            <div className="text-center">
              <button onClick={() => setStep(2)} className="mt-4 px-4 py-2 bg-orange-500 text-white rounded">Start</button>
            </div>
          </>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <>
            <label>Any recent changes to your personal or financial situation?</label>
            <div className="flex gap-4 mt-2">
              <button onClick={() => handleChange('q1', 'No')} className="bg-gray-400 text-white px-4 py-2 rounded">No</button>
              <button onClick={() => handleChange('q1', 'Yes')} className="bg-orange-500 text-white px-4 py-2 rounded">Yes</button>
            </div>
            {formData.q1 === 'Yes' && (
              <textarea placeholder="Please specify..." onChange={e => handleChange('q1', e.target.value)} className="w-full mt-2 p-2 border rounded" />
            )}
            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(1)}>Back</button>
              <button onClick={() => setStep(3)}>Next</button>
            </div>
          </>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <>
            <label>Do you expect significant expenses in the next 12–24 months?</label>
            <div className="flex gap-4 mt-2">
              <button onClick={() => handleChange('q2', 'No')} className="bg-gray-400 text-white px-4 py-2 rounded">No</button>
              <button onClick={() => handleChange('q2', 'Yes')} className="bg-orange-500 text-white px-4 py-2 rounded">Yes</button>
            </div>
            {formData.q2 === 'Yes' && (
              <textarea placeholder="Please specify..." onChange={e => handleChange('q2', e.target.value)} className="w-full mt-2 p-2 border rounded" />
            )}
            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(2)}>Back</button>
              <button onClick={() => setStep(4)}>Next</button>
            </div>
          </>
        )}

        {/* Step 4 */}
        {step === 4 && (
          <>
            <label>Is there anything specific you’d like to discuss during your upcoming review?</label>
            <textarea placeholder="This helps us tailor your meeting" onChange={e => handleChange('q5', e.target.value)} className="w-full p-2 border rounded mt-2" />
            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(3)}>Back</button>
              <button onClick={() => setStep(5)}>Next</button>
            </div>
          </>
        )}

        {/* Step 5 — Meeting Type */}
        {step === 5 && (
          <>
            <label>How would you like to meet?</label>
            <div className="flex gap-4 mt-2">
              <button onClick={() => handleChange('meetingType', 'virtual')} className="bg-orange-500 text-white px-4 py-2 rounded">Video Call</button>
              <button onClick={() => handleChange('meetingType', 'in_person')} className="bg-orange-500 text-white px-4 py-2 rounded">In Person</button>
            </div>
            {formData.meetingType && (
              <div className="flex justify-between mt-4">
                <button onClick={() => setStep(4)}>Back</button>
                <button
                  onClick={() => setStep(formData.meetingType === 'in_person' ? 6 : 7)}
                  className="bg-orange-500 text-white px-4 py-2 rounded"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 6 — Location Selector for In Person */}
        {step === 6 && formData.meetingType === 'in_person' && (
          <>
            <label>Where would you prefer to meet?</label>
            <div className="flex flex-col gap-2 mt-2">
              <button onClick={() => handleChange('location', 'Home')} className="bg-orange-500 text-white px-4 py-2 rounded">My home address</button>
              <button onClick={() => handleChange('location', 'Harvest')} className="bg-orange-500 text-white px-4 py-2 rounded">Harvest Associates</button>
              <button onClick={() => handleChange('location', 'Other')} className="bg-orange-500 text-white px-4 py-2 rounded">Another location</button>
            </div>
            {formData.location === 'Other' && (
              <textarea
                placeholder="Please specify..."
                onChange={e => handleChange('customLocationNote', e.target.value)}
                className="w-full mt-2 p-2 border rounded"
              />
            )}
            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(5)}>Back</button>
              <button onClick={() => setStep(7)} className="bg-orange-500 text-white px-4 py-2 rounded">Next</button>
            </div>
          </>
        )}

        {/* Step 7 — Booking */}
        {step === 7 && (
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
                  onClick={() => {
                    handleChange('meetingType', 'virtual');
                    setStep(7);
                  }}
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
                  onClick={() => {
                    handleChange('meetingType', 'in_person');
                    setStep(6); // Go back to location selector
                  }}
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
