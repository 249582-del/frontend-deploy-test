const express = require("express");
const nodemailer = require("nodemailer");

const Contact = require("../models/Contact");

const router = express.Router();

// =========================
// EMAIL TRANSPORTER
// =========================

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// =========================
// SUBMIT CONTACT FORM
// =========================

router.post("/", async (req, res) => {
  try {
    const {
      name,
      email,
      subject,
      message
    } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Save message in MongoDB
    const contact = await Contact.create({
      name,
      email,
      subject,
      message
    });

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,

      to: process.env.EMAIL_USER,

      replyTo: email,

      subject: `Foodie Contact: ${subject}`,

      text: `
New message from Foodie Contact Form

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `
    });

    res.status(201).json({
      message: "Message sent successfully",
      contact
    });

  } catch (error) {
    console.error("Contact Error:", error);

    res.status(500).json({
      message: "Failed to send message",
      error: error.message
    });
  }
});

// =========================
// GET ALL CONTACT MESSAGES
// =========================

router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({
      createdAt: -1
    });

    res.json(contacts);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch messages",
      error: error.message
    });
  }
});

module.exports = router;