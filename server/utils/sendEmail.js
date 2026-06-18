import nodemailer from "nodemailer";

const sendLoginEmail = async (toEmail, username) => {
  const { EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error("Email credentials are not configured.");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: EMAIL_USER,
    to: toEmail,
    subject: "Login Alert - ShopEZ",
    text: `Hi ${username}, you just logged into your ShopEZ account.`,
  });

  return true;
};

export default sendLoginEmail;