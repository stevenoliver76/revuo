import { useState } from 'react';

export default function Home() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    meetingType: 'in_person'
  });

  const handleChange = (q: any) => {
    // placeholder for change logic
  };

  return (
    <main className="min-h-screen bg-white bg-opacity-80 flex flex-col justify-center items-center relative text-center p-4">
      <img src="/logo.png" alt="Logo" className="absolute opacity-40 max-w-[80%] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="bg-white bg-opacity-90 p-6 rounded shadow-md w-full max-w-xl z-10">
        <h1 className="text-3xl font-bold mb-4">Your Annual Review with Adam</h1>
        <p className="text-gray-700 mb-6">Let’s help you get it booked — but first, a couple of quick questions to tailor your meeting.</p>
        <button
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
          onClick={() => setStep(2)}
        >
          Start
        </button>
      </div>
    </main>
  );
}