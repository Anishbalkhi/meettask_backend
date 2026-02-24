import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const fromEmail = process.env.SENDGRID_FROM_EMAIL;
const fromName = process.env.SENDGRID_FROM_NAME;
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

export const sendVerificationEmail = async (toEmail, token) => {
  const verificationUrl = `${frontendUrl}/verify-email?token=${token}`;

  const msg = {
    to: toEmail,
    from: { email: fromEmail, name: fromName },
    subject: 'Verify your MeetTask account',
    text: `Welcome to MeetTask!\n\nPlease verify your email address by clicking the link below:\n\n${verificationUrl}\n\nThis link will expire in 24 hours.\n\nIf you didn't create this account, please ignore this email.`
  };

  try {
    await sgMail.send(msg);
    console.log('Email sent successfully to', toEmail);
  } catch (error) {
    console.error('Failed to send email:', error.message);
    throw new Error('Failed to send verification email');
  }
};

export const sendPasswordResetEmail = async (toEmail, token) => {
  const resetUrl = `${frontendUrl}/reset-password?token=${token}`;

  const msg = {
    to: toEmail,
    from: { email: fromEmail, name: fromName },
    subject: 'Reset your MeetTask password',
    text: `You requested to reset your password.\n\nClick the link below to set a new password:\n\n${resetUrl}\n\nThis link will expire in 1 hour.\n\nIf you didn't request this, please ignore this email.`
  };

  try {
    await sgMail.send(msg);
    console.log('Password reset email sent successfully to', toEmail);
  } catch (error) {
    console.error('Failed to send email:', error.message);
    throw new Error('Failed to send password reset email');
  }
};
