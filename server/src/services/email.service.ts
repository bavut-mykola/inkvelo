import { Resend } from "resend";
import { AppError } from "../utils/AppError.js";

export const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendPasswordResetEmail(email: string, token: string) {
  const result = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject: "Reset your Inkvelo password",
    html: `
        <h2>Reset your password</h2>

        <p>We received a request to reset your Inkvelo password.</p>

        <p>Click the link below to set a new password:</p>

        <a href="http://localhost:5173/reset-password?token=${token}">
            Reset password
        </a>

        <p>This link will expire in 15 minutes.</p>

        <p>If you didn't request a password reset, you can ignore this email.</p>

        <p>Inkvelo Team</p>
    `,
  });

  if (result.error) {
    throw new AppError("Failed to send password reset email", 500);
  }
}
