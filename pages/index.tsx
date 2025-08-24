import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function HomeRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/login'); // Advisers land here
  }, [router]);

  return null; // Nothing to show
}