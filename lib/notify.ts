// lib/notify.ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const notifyAdviser = async ({
  to,
  clientName,
  meetingType,
  responses,
}: {
  to: string;
  clientName: string;
  meetingType: string;
  responses: { [key: string]: string };
}) => {
  const formattedResponses = Object.entries(responses)
    .map(([key, value]) => `<p><strong>${key}:</strong> ${value}</p>`)
    .join('');

  await resend.emails.send({
    from: 'Revuo <onboarding@resend.dev>', // will switch to your domain later
    to,
    subject: `✅ ${clientName} booked a ${meetingType} meeting`,
    html: `
      <h2>New Client Booking</h2>
      <p><strong>Name:</strong> ${clientName}</p>
      <p><strong>Meeting Type:</strong> ${meetingType}</p>
      <h3>Responses:</h3>
      ${formattedResponses}
    `,
  });
};

export default notifyAdviser;