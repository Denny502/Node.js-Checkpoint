// email-sender-ethereal.js
const nodemailer = require('nodemailer');

async function main() {
  const testAccount = await nodemailer.createTestAccount();

  const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass
    }
  });

  const info = await transporter.sendMail({
    from: '"Node Test" <no-reply@example.com>',
    to: 'someone@example.com',
    subject: 'Hello from Node.js',
    text: 'This is a test email sent using nodemailer + Ethereal',
    html: '<b>This is a test email sent using nodemailer + Ethereal</b>'
  });

  console.log('Message sent: %s', info.messageId);
  console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
}

main().catch(err => console.error(err));
