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

export async function sendEmailChangeConfirmation(
  email: string,
  token: string,
) {
  const result = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject: "Change your Inkvelo email",
    html: `
        <h2>Change your Email</h2>

        <p>We received a request to change your Inkvelo email.</p>

        <p>Click the link below to confirm your new email:</p>

        <a href="http://localhost:5173/confirm-email?token=${token}">
            Change email
        </a>

        <p>This link will expire in 15 minutes.</p>

        <p>If you didn't request an email change, you can ignore this email.</p>

        <p>Inkvelo Team</p>
    `,
  });

  if (result.error) {
    console.error(result.error);
    throw new AppError("Failed to send email change email", 500);
  }
}

export async function sendEmailChangeNotification(oldEmail: string) {
  const result = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: oldEmail,
    subject: "Your Inkvelo email has been changed",
    html: `
      <h2>Your Inkvelo email has been changed</h2>

      <p>The email address associated with your Inkvelo account has been successfully changed.</p>

      <p>If you didn't request this change, please contact our support team immediately.</p>

      <p>Inkvelo Team</p>`,
  });

  if (result.error) {
    throw new AppError("Failed to send email", 500);
  }
}
