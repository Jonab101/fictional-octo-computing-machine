import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function createVerificationUrl(baseUrl, token) {
  const url = new URL(baseUrl);
  url.searchParams.set('token', token);
  return url.toString();
}

function createPasswordResetUrl(baseUrl, token) {
  const url = new URL(baseUrl);
  url.searchParams.set('token', token);
  return url.toString();
}

export function createSmtpEmailProvider(config) {
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.password },
  });

  return Object.freeze({
    name: 'smtp',
    async sendVerificationEmail({ to, token, verificationUrl }) {
      const link = createVerificationUrl(verificationUrl, token);
      const safeLink = escapeHtml(link);
      await transporter.sendMail({
        from: config.from,
        to,
        subject: 'Verify your GIVEAWAY email address',
        text: `Verify your email address by visiting: ${link}`,
        html: `<p>Verify your GIVEAWAY email address:</p><p><a href="${safeLink}">Verify email</a></p>`,
      });
      return { sent: true };
    },
    async sendPasswordResetEmail({ to, token, passwordResetUrl }) {
      const link = createPasswordResetUrl(passwordResetUrl, token);
      const safeLink = escapeHtml(link);
      await transporter.sendMail({
        from: config.from,
        to,
        subject: 'Reset your GIVEAWAY password',
        text: `Reset your GIVEAWAY password by visiting: ${link}`,
        html: `<p>We received a request to reset your GIVEAWAY password.</p><p><a href="${safeLink}">Reset password</a></p><p>If you did not request this, you can ignore this email.</p>`,
      });
      return { sent: true };
    },
  });
}
