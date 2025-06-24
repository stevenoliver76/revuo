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

  const isYes = (value: string) => value && value !== 'No';

  return (
    <main
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{
        backgroundImage: 'url(/logo.png)',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: '1200px',
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="bg-white bg-opacity-90 p-8 rounded-xl shadow-lg max-w-xl w-full space-y-6">
        {step === 1 && (
          <>
            <h1 className="text-3xl font-bold text-center">Your Upcoming Review with Adam</h1>
            <p className="text-center text-gray-600">
              Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.
            </p>
            <div className="text-center">
              <button onClick={() => setStep(2)} className="mt-4 px-4 py-2 bg-orange-600 text-white rounded">
                Start
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <label className="block font-medium">
              Any recent changes to your personal or financial situation?
            </label>
            <div className="flex gap-4 mt-2 justify-center">
              <button
                onClick={() => handleChange('q1', 'No')}
                className={`px-4 py-2 rounded ${formData.q1 === 'No' ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}
              >
                No
              </button>
              <button
                onClick={() => handleChange('q1', 'Yes')}
                className={`px-4 py-2 rounded ${isYes(formData.q1) ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}
              >
                Yes
              </button>
            </div>
            {isYes(formData.q1) && (
              <textarea
                placeholder="Please specify..."
                onChange={e => handleChange('q1', e.target.value)}
                className="w-full mt-3 p-2 border rounded"
              />
            )}
            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(1)}>Back</button>
              <button onClick={() => setStep(3)} className="bg-orange-600 text-white px-4 py-2 rounded">Next</button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <label className="block font-medium">
              Do you expect significant expenses in the next 12–24 months?
            </label>
            <div className="flex gap-4 mt-2 justify-center">
              <button
                onClick={() => handleChange('q2', 'No')}
                className={`px-4 py-2 rounded ${formData.q2 === 'No' ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}
              >
                No
              </button>
              <button
                onClick={() => handleChange('q2', 'Yes')}
                className={`px-4 py-2 rounded ${isYes(formData.q2) ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}
              >
                Yes
              </button>
            </div>
            {isYes(formData.q2) && (
              <textarea
                placeholder="Please specify..."
                onChange={e => handleChange('q2', e.target.value)}
                className="w-full mt-3 p-2 border rounded"
              />
            )}
            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(2)}>Back</button>
              <button onClick={() => setStep(4)} className="bg-orange-600 text-white px-4 py-2 rounded">Next</button>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <label className="block font-medium">
              Is there anything specific you’d like to discuss during your upcoming review?
            </label>
            <textarea
              placeholder="Let me know here"
              onChange={e => handleChange('q5', e.target.value)}
              className="w-full p-2 border rounded mt-2"
            />
            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(3)}>Back</button>
              <button onClick={() => setStep(5)} className="bg-orange-600 text-white px-4 py-2 rounded">Next</button>
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <label className="block font-medium">How would you like to meet?</label>
            <div className="flex gap-4 mt-2 justify-center">
              <button
                onClick={() => handleChange('meetingType', 'virtual')}
                className={`px-4 py-2 rounded ${formData.meetingType === 'virtual' ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}
              >
                Video Call
              </button>
              <button
                onClick={() => handleChange('meetingType', 'in_person')}
                className={`px-4 py-2 rounded ${formData.meetingType === 'in_person' ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}
              >
                In Person
              </button>
            </div>
            {formData.meetingType && (
              <div className="flex justify-between mt-4">
                <button onClick={() => setStep(4)}>Back</button>
                <button onClick={() => setStep(formData.meetingType === 'in_person' ? 6 : 7)} className="bg-orange-600 text-white px-4 py-2 rounded">
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {step === 6 && formData.meetingType === 'in_person' && (
          <>
            <label className="block font-medium">Where would you prefer to meet?</label>
            <div className="flex flex-col gap-2 mt-2">
              {['Home', 'Harvest', 'Other'].map(option => (
                <button
                  key={option}
                  onClick={() => handleChange('location', option)}
                  className={`px-4 py-2 rounded ${formData.location === option ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}
                >
                  {option === 'Home' ? 'My home address' : option === 'Harvest' ? 'Harvest Associates' : 'Another location'}
                </button>
              ))}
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
              <button onClick={() => setStep(7)} className="bg-orange-600 text-white px-4 py-2 rounded">Next</button>
            </div>
          </>
        )}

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
                    setStep(6);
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
