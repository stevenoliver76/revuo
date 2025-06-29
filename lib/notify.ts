// lib/notify.ts

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function notifyAdviser(
  to: string,
  clientName: string,
  meetingType: string,
  answers: Record<string, string>
) {
  const subject = `New booking from ${clientName}`;
  const html = `
    <h2>New Client Meeting Booked</h2>
    <p><strong>Client:</strong> ${clientName}</p>
    <p><strong>Meeting Type:</strong> ${meetingType}</p>
    <h3>Answers:</h3>
    <ul>
      ${Object.entries(answers).map(
        ([question, answer]) => `<li><strong>${question}</strong>: ${answer}</li>`
      ).join('')}
    </ul>
  `;

  const result = await resend.emails.send({
    from: 'Review Portal <onboarding@resend.dev>',
    to,
    subject,
    html
  });

  return result;
}