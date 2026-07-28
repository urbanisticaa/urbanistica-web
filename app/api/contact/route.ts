import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, project, turnstileToken } =
      await request.json();

    // Verify Cloudflare Turnstile
    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: process.env.TURNSTILE_SECRET_KEY!,
          response: turnstileToken,
        }),
      }
    );

    const verificationResult =
      await verification.json();

    if (!verificationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Turnstile verification failed.",
        },
        {
          status: 400,
        }
      );
    }

    // Send email
    await resend.emails.send({
      from: "Urbanistica <hello@urbanistica.wtf>",
      to: "hello@urbanistica.wtf",
      subject: "New Project Inquiry",
      html: `
        <h2>New Project Inquiry</h2>

        <p><strong>Name:</strong> ${name}</p>

        <p><strong>Email:</strong> ${email}</p>

        <p><strong>Project:</strong></p>

        <p>${project}</p>
      `,
    });

    return NextResponse.json({
      success: true,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}