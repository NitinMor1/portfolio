import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,   // nitinnitin29895@gmail.com
        pass: process.env.GMAIL_PASS,   // Gmail App Password (16 chars)
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: 'nitinnitin29895@gmail.com',
      replyTo: email,
      subject: `📩 New message from ${name} — Portfolio`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e2e8f0; border-radius: 12px; overflow: hidden; border: 1px solid #1e293b;">
          <div style="background: linear-gradient(135deg, #3b82f6, #8b5cf6); padding: 28px 32px;">
            <h1 style="margin: 0; font-size: 22px; color: #fff;">New Portfolio Contact</h1>
            <p style="margin: 6px 0 0; color: rgba(255,255,255,0.75); font-size: 14px;">Someone reached out via your portfolio website</p>
          </div>
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #1e293b; color: #94a3b8; font-size: 13px; width: 100px;">Name</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #1e293b; font-weight: 600; color: #e2e8f0;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #1e293b; color: #94a3b8; font-size: 13px;">Email</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #1e293b;"><a href="mailto:${email}" style="color: #3b82f6; text-decoration: none;">${email}</a></td>
              </tr>
            </table>
            <div style="margin-top: 24px;">
              <p style="color: #94a3b8; font-size: 13px; margin: 0 0 10px;">Message</p>
              <div style="background: #111827; border-radius: 8px; padding: 18px 20px; border-left: 3px solid #3b82f6; font-size: 15px; line-height: 1.7; color: #e2e8f0; white-space: pre-wrap;">${message}</div>
            </div>
            <div style="margin-top: 28px; padding-top: 20px; border-top: 1px solid #1e293b; font-size: 12px; color: #475569;">
              Sent from your portfolio at nitinmor.dev · Reply directly to this email to respond to ${name}.
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact email error:', error);
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
  }
}
