import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const adviser_email = req.query.adviser_email as string;

  if (!adviser_email) {
    return res.status(400).json({ error: 'Missing adviser_email parameter' });
  }

  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .eq('adviser_email', adviser_email);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.status(200).json(data);
}