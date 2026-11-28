import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message, honeypot } = body;

    // Server-side validation
    if (honeypot) return NextResponse.json({ error: 'Spam detected' }, { status: 400 });
    if (!name || !email || !message) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    if (message.length > 2000) return NextResponse.json({ error: 'Message too long' }, { status: 400 });

    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>', // Use a verified domain
      to: process.env.CONTACT_TO_EMAIL as string,
      subject: `New message from ${name}`,
      text: `From: ${name} <${email}>\n\nMessage:\n${message}`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
