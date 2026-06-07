// api/contact.ts
import { createTransport } from "nodemailer";

const transporter = createTransport({
  service: "gmail",
  auth: {
    user: "sujixd96@gmail.com",
    pass: "ctvdlerhkldkxpxa", // Aapka Gmail App Password
  },
});

export async function handleContactSubmit(reqData: { name: string; phone: string; serviceRequired: string; message: string }) {
  if (!reqData.name || !reqData.phone || !reqData.serviceRequired || !reqData.message) {
    throw new Error("Missing required fields");
  }

  // Direct Nodemailer execution without Database hooks ❌
  await transporter.sendMail({
    from: `"Ramesh Plumber Website" <sujixd96@gmail.com>`,
    to: "sujixd96@gmail.com",
    subject: `New Contact Form Submission - ${reqData.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #EFEBE3; padding: 20px; border-radius: 12px;">
        <h2 style="color: #1C2B21; text-align: center;">New Lead Received!</h2>
        <div style="background: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #eee;"><strong>Name:</strong></td><td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;">${reqData.name}</td></tr>
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #eee;"><strong>Phone:</strong></td><td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;">${reqData.phone}</td></tr>
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #eee;"><strong>Service Required:</strong></td><td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #1C2B21; font-weight: bold;">${reqData.serviceRequired}</td></tr>
            <tr><td style="padding: 12px 0;"><strong>Message:</strong></td><td style="padding: 12px 0; color: #666; line-height: 1.5;">${reqData.message}</td></tr>
          </table>
        </div>
        <p style="margin-top: 20px; color: #666; font-size: 11px; text-align: center;">Submitted on ${new Date().toLocaleString()}</p>
      </div>
    `,
  });

  return { success: true };
}