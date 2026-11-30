import { NextResponse } from 'next/server';

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  service?: unknown;
  concern?: unknown;
  hearAbout?: unknown;
  referralName?: unknown;
  website?: unknown; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid form submission.' },
      { status: 400 },
    );
  }

  // Honeypot trap: silently accept bot submissions without delivering
  if (cleanString(payload.website, 200).length > 0) {
    return NextResponse.json({ ok: true, message: 'Thank you!' });
  }

  const fullName = cleanString(payload.fullName, 160);
  const email = cleanString(payload.email, 200);
  const service = cleanString(payload.service, 120);
  const concern = cleanString(payload.concern, 3000);
  const hearAbout = cleanString(payload.hearAbout, 120);
  const referralName = cleanString(payload.referralName, 160);

  if (!fullName) {
    return NextResponse.json(
      { ok: false, error: 'Please enter your full name.' },
      { status: 400 },
    );
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 400 },
    );
  }

  if (!service) {
    return NextResponse.json(
      { ok: false, error: 'Please select which service you are interested in.' },
      { status: 400 },
    );
  }

  if (!concern) {
    return NextResponse.json(
      { ok: false, error: 'Please share your biggest concern or struggle right now.' },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  const recipientEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'hello@dominiquevellutini.com';

  if (resendApiKey) {
    const emailText = [
      `New inquiry from ${fullName} (${email})`,
      `Service: ${service}`,
      `Biggest concern/struggle: ${concern}`,
      hearAbout ? `How did you hear about me: ${hearAbout}` : null,
      referralName ? `Recommended by: ${referralName}` : null,
    ]
      .filter(Boolean)
      .join('\n\n');

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL?.trim() || 'Website <onboarding@resend.dev>',
        to: [recipientEmail],
        reply_to: email,
        subject: `New Website Inquiry from ${fullName}`,
        text: emailText,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'We could not deliver your message automatically right now. Please email hello@dominiquevellutini.com directly.',
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Thank you! Your message has been sent to Dominique.',
    });
  }

  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName,
        email,
        service,
        concern,
        hearAbout,
        referralName,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'We could not deliver your message automatically right now. Please email hello@dominiquevellutini.com directly.',
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Thank you! Your message has been sent to Dominique.',
    });
  }

  return NextResponse.json(
    {
      ok: false,
      error:
        'Online form delivery is not configured yet on this server. Please email hello@dominiquevellutini.com directly.',
    },
    { status: 503 },
  );
}
