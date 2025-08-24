// components/ClientCard.tsx
import Link from 'next/link';

export default function ClientCard({ client }: { client: any }) {
  return (
    <div className="bg-white border rounded p-4 shadow-sm hover:shadow-md transition">
      <h2 className="text-lg font-semibold">{client.name}</h2>
      <p className="text-sm text-gray-600">{client.email}</p>
      <p className="text-sm">Next Review: {client.next_review_date || 'Not set'}</p>
      <p className="text-sm">Status: {client.status || 'Pending'}</p>
      <Link
        href={`/client/${client.id}`}
        className="mt-2 inline-block text-blue-600 text-sm underline"
      >
        View Client
      </Link>
    </div>
  );
}