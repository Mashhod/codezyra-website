import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/contact", async (req, res) => {
  const { name, email, phone, company, service, budget, urgency, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Name, email, and message are required!",
    });
  }

  try {
    // ✉️ Setup transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 🌈 Light Blue Gradient Email Template
    const mailOptions = {
      from: `"💼 CodeZyra Website" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: `📩 New Contact Form from ${name}`,
      html: `
      <div style="
        background: linear-gradient(180deg, #dbeafe, #e0e7ff, #f0f9ff);
        padding: 50px 0;
        font-family: 'Poppins', 'Segoe UI', sans-serif;
        color: #0f172a;
        text-align: center;
      ">
        <div style="
          max-width: 750px;
          margin: 0 auto;
          background: #ffffff;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
          border: 1px solid #dbeafe;
          text-align: left;
        ">

          <h1 style="
            font-size: 30px;
            margin-bottom: 20px;
            color: #1e3a8a;
            font-weight: 700;
            text-align: center;
          ">
            ✨ New Contact Form Submission
          </h1>

          <p style="font-size: 17px; text-align: center; color: #334155;">
            You’ve received a new message from your website 🚀
          </p>

          <table style="
            width: 100%;
            margin-top: 30px;
            border-collapse: collapse;
            font-size: 16px;
            color: #1e293b;
          ">
            <tr><td style="padding: 8px 0;"><strong>👤 Name:</strong></td><td>${name}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>📧 Email:</strong></td><td>${email}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>📞 Phone:</strong></td><td>${phone || "N/A"}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>🏢 Company:</strong></td><td>${company || "N/A"}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>🛠️ Service:</strong></td><td>${service || "N/A"}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>💰 Budget:</strong></td><td>${budget || "N/A"}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>⚡ Urgency:</strong></td><td>${urgency || "N/A"}</td></tr>
          </table>

          <div style="
            background: linear-gradient(135deg, #93c5fd, #bfdbfe);
            color: #0f172a;
            margin-top: 30px;
            padding: 20px;
            border-radius: 12px;
            font-size: 16px;
            line-height: 1.6;
            border: 1px solid #93c5fd;
          ">
            <strong>📝 Message:</strong>
            <p style="margin-top: 10px;">${message}</p>
          </div>

          <div style="
            margin-top: 40px;
            font-size: 15px;
            color: #334155;
            background: #f0f9ff;
            padding: 14px;
            border-radius: 8px;
            text-align: center;
          ">
            🌤️ Thank you for using CodeZyra! Stay creative 💙
          </div>
        </div>

        <p style="margin-top: 25px; font-size: 13px; color: #64748b;">
          © ${new Date().getFullYear()} CodeZyra | Designed with 💙 by Abeer
        </p>
      </div>
      `,
    };

    // 🚀 Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "✅ Light blue gradient email sent successfully!",
    });
  } catch (err) {
    console.error("Email error:", err);
    res.status(500).json({
      success: false,
      message: "❌ Failed to send email.",
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Light Blue Email Server running on port ${PORT}`)
);
