import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  // TODO: Integrate with Nodemailer, Resend, or SendGrid to send emails.
  // Example with Resend:
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({ from: 'portfolio@yourdomain.com', to: 'you@example.com', subject: `Message from ${name}`, text: message });

  console.log("Contact form submission:", { name, email, message });

  return NextResponse.json({ success: true });
}
