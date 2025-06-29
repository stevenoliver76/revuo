// pages/api/notify.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Only POST allowed' });
  }

  const {
    adviserName,
    clientName,
    meetingType,
    meetingTime,
    responses,
  } = req.body;

  try {
    const result = await resend.emails.send({
      from: 'Client Booking <bookings@yourdomain.com>',
      to: 'adviser@yourfirm.com', // ✅ Replace with your real address
      subject: `New meeting booked by ${clientName}`,
      html: `
        <h3>Hi ${adviserName},</h3>
        <p><strong>${clientName}</strong> just booked a meeting.</p>
        <p><strong>Meeting type:</strong> ${meetingType}</p>
        <p><strong>Time:</strong> ${meetingTime || 'Check your Cal.com dashboard.'}</p>
        <h4>Review Responses:</h4>
        <ul>
          ${responses
            .map(
              (r: any) =>
                `<li><strong>${r.question}:</strong> ${r.answer}${
                  r.notes ? `<br/><em>Notes:</em> ${r.notes}` : ''
                }</li>`
            )
            .join('')}
        </ul>
        <p><a href="https://yourportal.com/admin">View full responses</a></p>
      `,
    });

    return res.status(200).json({ success: true, result });
  } catch (error: any) {
    console.error('❌ Email failed:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}