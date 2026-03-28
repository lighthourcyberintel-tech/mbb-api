const express = require("express");
const router = express.Router();
const { Resend } = require("resend");

router.post("/", async (req, res) => {
  const { name, email, phone, message, interest } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: "Name, email, and message are required" });

  if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "placeholder") {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL,
        to: "abreparker923@gmail.com",
        subject: `New Contact Form Submission - ${interest || "General Inquiry"}`,
        html: `<h2>New Message from ${name}</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
          <p><strong>Interest:</strong> ${interest || "Not specified"}</p>
          <p><strong>Message:</strong></p><p>${message}</p>`,
      });
    } catch (err) {
      console.error("Email send failed:", err.message);
    }
  } else {
    console.log("Contact form submission (email not configured):", { name, email, phone, interest, message });
  }

  res.json({ message: "Message received. We will be in touch soon!" });
});

module.exports = router;
