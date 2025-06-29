// pages/api/send-email.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { notifyAdviser } from '../../lib/notify'; // assuming you've moved notify.ts to lib/

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Only POST requests allowed' });
  }

  try {
    const { adviserEmail, clientName, meetingType, answers } = req.body;

    if (!adviserEmail || !clientName || !meetingType || !answers) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const result = await notifyAdviser(adviserEmail, clientName, meetingType, answers);

    return res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('❌ Email send error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}