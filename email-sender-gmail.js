require('dotenv').config();  // load .env file

const nodemailer = require('nodemailer');

async function main() {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const info = await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: 'Test email from Node.js with dotenv',
    text: 'Hello! This email was sent using a .env file for credentials.',
    html: '<b>Hello! This email was sent using a .env file for credentials.</b>'
  });

  console.log('Message sent: %s', info.messageId);
}

main().catch(err => console.error(err));
