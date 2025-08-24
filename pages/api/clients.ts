import type { NextApiRequest, NextApiResponse } from 'next';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const supabase = createRouteHandlerClient({ cookies });

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError || !session) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const userEmail = session.user.email;

  const { data: clients, error } = await supabase
    .from('clients')
    .select('*')
    .eq('adviser_email', userEmail);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(200).json(clients);
}