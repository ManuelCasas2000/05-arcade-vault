import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactFormPayload {
  name: string;
  email: string;
  message: string;
}

interface ContactApiResponse {
  success: boolean;
  error?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<ContactFormPayload>;
  const { name, email, message } = payload;

  if (!name || !email || !message || !EMAIL_REGEX.test(email)) {
    return NextResponse.json<ContactApiResponse>(
      { success: false, error: "Nombre, correo electrónico y mensaje son requeridos, y el correo debe tener un formato válido." },
      { status: 400 }
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: process.env.CONTACT_TO_EMAIL!,
      subject: process.env.CONTACT_EMAIL_SUBJECT!,
      replyTo: email,
      text: `${process.env.CONTACT_EMAIL_INTRO}\n\nNombre: ${name}\nCorreo: ${email}\nMensaje: ${message}`,
    });

    if (error) {
      return NextResponse.json<ContactApiResponse>({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json<ContactApiResponse>({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json<ContactApiResponse>(
      { success: false, error: "No se pudo enviar el correo. Intenta de nuevo." },
      { status: 500 }
    );
  }
}
