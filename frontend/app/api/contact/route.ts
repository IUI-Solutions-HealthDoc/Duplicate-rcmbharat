import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, org, email, phone, message } = body || {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST || "smtp.hostinger.com";
    const port = parseInt(process.env.SMTP_PORT || "465", 10);
    const secure = process.env.SMTP_SECURE !== "false";
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const recipient = process.env.CONTACT_EMAIL_TO || "info@bharatrcm.com";

    // If Hostinger SMTP credentials are provided, send email via nodemailer
    if (user && pass) {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
          user,
          pass,
        },
      });

      const mailOptions = {
        from: `"${name} (RCM Bharat Contact)" <${user}>`,
        replyTo: email,
        to: recipient,
        subject: `New Inquiry from ${name} - ${org || "Healthcare Provider"}`,
        text: `
Name: ${name}
Organisation: ${org || "N/A"}
Email: ${email}
Phone: ${phone || "N/A"}

Message:
${message}
        `,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; padding: 24px; border-radius: 8px;">
            <h2 style="color: #0E3B36; margin-top: 0;">New Contact Form Submission</h2>
            <p style="color: #555;">You have received a new inquiry via the RCM Bharat contact page:</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #333; width: 130px;">Full Name:</td>
                <td style="padding: 8px 0; color: #555;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #333;">Organisation:</td>
                <td style="padding: 8px 0; color: #555;">${org || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #333;">Email:</td>
                <td style="padding: 8px 0; color: #555;"><a href="mailto:${email}">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #333;">Phone:</td>
                <td style="padding: 8px 0; color: #555;">${phone || "N/A"}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 16px; background-color: #f9fdfa; border-left: 4px solid #1B6E63; border-radius: 4px;">
              <h3 style="margin-top: 0; color: #0E3B36; font-size: 14px;">Message Content:</h3>
              <p style="color: #333; white-space: pre-wrap; margin-bottom: 0;">${message}</p>
            </div>
            <p style="font-size: 12px; color: #999; margin-top: 24px; text-align: center;">
              Sent automatically from RCM Bharat Website (www.bharatrcm.com)
            </p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
    } else {
      console.log(
        "[Contact Form API] Form submission received:",
        { name, org, email, phone, message },
        "\nNote: Configure SMTP_USER and SMTP_PASS in .env.local to send live Hostinger emails."
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully.",
    });
  } catch (error: any) {
    console.error("[Contact API Error]:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
