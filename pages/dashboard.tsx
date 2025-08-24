// pages/dashboard.tsx
export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#f8f6f2] text-slate-900">
      {/* Header */}
<header className="flex items-center justify-between p-6 border-b bg-white shadow-sm">
  {/* Left: Revuo logo + title */}
  <div className="flex items-center gap-3">
    <img
      src="/revuo-logo.png"
      alt="Revuo"
      className="h-20 w-auto"
    />
    <h1 className="text-lg font-medium text-slate-700">
      Adviser Dashboard
    </h1>
  </div>

  {/* Right: Firm logo */}
  <div>
    <img
      src="/logo.png"   // Replace with actual filename (e.g., harvest.png)
      alt="Firm Logo"
      className="h-15 w-auto"
    />
  </div>
</header>

      {/* Main content */}
      <section className="max-w-6xl mx-auto p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Clients */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Clients</h2>
          <p className="text-slate-600">Your client list will show here.</p>
        </div>

        {/* Upcoming reviews */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Upcoming Reviews</h2>
          <p className="text-slate-600">Upcoming reviews will show here.</p>
        </div>

        {/* Emails */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Send Emails</h2>
          <p className="text-slate-600">Send review invites to clients here.</p>
        </div>

        {/* Calendar */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Calendar</h2>
          <p className="text-slate-600">Link and manage your availability.</p>
        </div>
      </section>
    </main>
  );
}