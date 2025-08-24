// pages/dashboard.tsx
export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#f8f6f2] text-slate-900">
      <header className="flex items-center gap-3 p-6 border-b bg-white">
        <img
          src="/revuo-logo.png"
          alt="Revuo"
          className="h-8 w-auto"
        />
        <span className="text-sm text-slate-500">Adviser Dashboard (MVP)</span>
      </header>

      <section className="max-w-5xl mx-auto p-8">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-2 text-slate-600">
          If you can read this, the dashboard route is wired up correctly.
        </p>
      </section>
    </main>
  );
}