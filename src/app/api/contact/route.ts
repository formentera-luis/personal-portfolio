import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

const noBreaks = (s: string) => !/[\r\n\u2028\u2029\0]/.test(s);

const schema = z.object({
  name: z
    .string({ message: "Please enter your full name." })
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer.")
    .refine(noBreaks, "Invalid name."),
  email: z
    .string({ message: "Please enter a valid email address." })
    .trim()
    .max(200, "Email address is too long.")
    .email("Please enter a valid email address."),
  message: z
    .string({ message: "Please enter a message." })
    .trim()
    .min(10, "Your message should be at least 10 characters.")
    .max(5000, "Your message must be 5,000 characters or fewer."),
  // Avoid common autofill field names like "website" on the frontend
  companyFax: z.string().nullish(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Check honeypot before schema validation so bots always get a fake success
  if (
    body &&
    typeof body === "object" &&
    "companyFax" in body &&
    typeof (body as Record<string, unknown>).companyFax === "string" &&
    ((body as Record<string, unknown>).companyFax as string).trim().length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 400 },
    );
  }

  const { name, email, message } = parsed.data;

  const key = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!key || !to || !from) {
    return NextResponse.json(
      { error: "Email is not configured yet on the server." },
      { status: 503 },
    );
  }

  const resend = new Resend(key);
  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      console.error("Resend rejected contact email:", error);
      return NextResponse.json(
        { error: "Could not send your message. Please try again later." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { error: "Could not send your message. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}