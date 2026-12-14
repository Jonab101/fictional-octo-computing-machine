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

export function createDevelopmentEmailProvider({ verificationUrl }) {
  return Object.freeze({
    name: 'development',
    async sendVerificationEmail({ token }) {
      return { verificationUrl: createVerificationUrl(verificationUrl, token) };
    },
    async sendPasswordResetEmail({ token, passwordResetUrl }) {
      return { passwordResetUrl: createPasswordResetUrl(passwordResetUrl, token) };
    },
  });
}
