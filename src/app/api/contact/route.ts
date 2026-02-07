import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Create transporter using Gmail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Email to you (admin)
    const adminMailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.CONTACT_EMAIL_TO,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <h2>New Message from Your Portfolio Contact Form</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
        <hr>
        <p><em>Reply to: ${email}</em></p>
      `,
    };

    // Confirmation email to user
    const userMailOptions = {
      from: process.env.GMAIL_USER,
      to: email,
      subject: "Thank you for reaching out!",
      html: `
        <h2>Hi ${name},</h2>
        <p>Thank you for your message! I've received your inquiry and will get back to you within 24 hours.</p>
        <p>In the meantime, feel free to check out my:</p>
        <ul>
          <li><a href="https://your-portfolio.com/resume">Resume</a></li>
          <li><a href="https://your-portfolio.com/case-studies">Case Studies</a></li>
          <li><a href="https://www.linkedin.com/in/karan-gulati-91222518b/">LinkedIn Profile</a></li>
        </ul>
        <p>Best regards,<br>Karan</p>
      `,
    };

    // Send email to admin
    await transporter.sendMail(adminMailOptions);
    
    // Send confirmation email to user
    await transporter.sendMail(userMailOptions);

    console.log(`Email received from ${name} (${email})`);

    return NextResponse.json(
      { 
        success: true,
        message: "Thank you for reaching out! Check your email for confirmation. I'll get back to you soon." 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
