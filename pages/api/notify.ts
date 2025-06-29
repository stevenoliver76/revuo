// pages/api/notify.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import notifyAdviser from '../../lib/notify';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { to, clientName, meetingType, responses } = req.body;

  try {
    await notifyAdviser({ to, clientName, meetingType, responses });
    res.status(200).json({ success: true });
  } catch (error: any) {
    console.error('Notify error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}