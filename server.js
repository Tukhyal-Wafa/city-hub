require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();
const port = process.env.PORT || 5000;
const frontendOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:3000";
const serverBaseUrl = process.env.SERVER_BASE_URL || `http://localhost:${port}`;
const requestsFilePath = path.join(__dirname, "author_requests.json");

app.use(cors({ origin: frontendOrigin }));
app.use(express.json());

const defaultGmailHost = process.env.EMAIL_SMTP_USER?.endsWith("@gmail.com")
  ? "smtp.gmail.com"
  : undefined;
const smtpHost = process.env.EMAIL_SMTP_HOST || defaultGmailHost;
const smtpPort = Number(
  process.env.EMAIL_SMTP_PORT || (smtpHost === "smtp.gmail.com" ? 465 : 587),
);
const smtpUser = process.env.EMAIL_SMTP_USER;
const smtpPass = process.env.EMAIL_SMTP_PASS;
const smtpSecure =
  process.env.EMAIL_SMTP_SECURE === "true" ||
  (!process.env.EMAIL_SMTP_HOST && smtpHost === "smtp.gmail.com");
const fromEmail =
  process.env.EMAIL_FROM || smtpUser || "no-reply@cityhub.example.com";
const authorAdminEmail =
  process.env.AUTHOR_ADMIN_EMAIL || "tukhyalwafa@gmail.com";

const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpSecure,
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
});

const loadRequests = () => {
  try {
    if (!fs.existsSync(requestsFilePath)) {
      return [];
    }
    const content = fs.readFileSync(requestsFilePath, "utf-8");
    return JSON.parse(content || "[]");
  } catch (error) {
    console.error("Failed to load author requests:", error);
    return [];
  }
};

const saveRequests = (requests) => {
  try {
    fs.writeFileSync(
      requestsFilePath,
      JSON.stringify(requests, null, 2),
      "utf-8",
    );
  } catch (error) {
    console.error("Failed to save author requests:", error);
  }
};

app.get("/api/author-request-status", (req, res) => {
  const { email } = req.query;
  if (!email) {
    return res.status(400).json({ error: "Email is required." });
  }
  const requests = loadRequests();
  const request = requests.find((item) => item.email === email.toLowerCase());
  if (!request) {
    return res.json({ status: "none" });
  }
  return res.json({ status: request.status, requestId: request.id });
});

app.post("/api/author-request", async (req, res) => {
  const { email, name } = req.body;
  if (!email || !name) {
    return res.status(400).json({ error: "Name and email are required." });
  }

  if (!smtpHost || !smtpUser || !smtpPass) {
    return res.status(500).json({ error: "Email service is not configured." });
  }

  const requests = loadRequests();
  const normalizedEmail = email.toLowerCase();
  let request = requests.find((item) => item.email === normalizedEmail);

  if (!request) {
    request = {
      id: uuidv4(),
      name,
      email: normalizedEmail,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    requests.push(request);
  } else {
    request.name = name;
    request.status = "pending";
    request.createdAt = new Date().toISOString();
  }

  saveRequests(requests);

  const approvalLink = `${serverBaseUrl}/api/author-approve?id=${request.id}`;
  const mailOptionsAdmin = {
    from: fromEmail,
    to: authorAdminEmail,
    subject: "CityHub Author Approval Request",
    replyTo: request.email,
    html: `
      <div style="font-family: Arial, sans-serif; color: #111; line-height:1.5;">
        <p>Hello Admin,</p>
        <p>
          A new author registration request is awaiting your approval.
        </p>
        <ul>
          <li><strong>Name:</strong> ${request.name}</li>
          <li><strong>Email:</strong> ${request.email}</li>
        </ul>
        <p>
          Click the button below to approve this user as an author.
        </p>
        <p>
          <a
            href="${approvalLink}"
            style="display:inline-block;padding:12px 20px;background:#1d4ed8;color:#fff;text-decoration:none;border-radius:8px;"
          >Approve Author</a>
        </p>
        <p>If you do not want to approve this request, ignore this email.</p>
      </div>
    `,
  };

  const mailOptionsUser = {
    from: fromEmail,
    to: request.email,
    subject: "CityHub Author Request Submitted",
    html: `
      <div style="font-family: Arial, sans-serif; color: #111; line-height:1.5;">
        <p>Hello ${request.name},</p>
        <p>
          Your author registration request has been sent to central authorization.
        </p>
        <p>
          The administrator at <strong>${authorAdminEmail}</strong> will review your request and approve it.
        </p>
        <p>
          You will be marked as an author once your request is confirmed.
        </p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptionsAdmin);
    try {
      await transporter.sendMail(mailOptionsUser);
    } catch (userErr) {
      console.error("Failed to send confirmation email to requester:", userErr);
    }
    return res.json({ success: true, requestId: request.id });
  } catch (error) {
    console.error("Failed to send author approval email:", error);
    return res.status(500).json({ error: "Failed to send the email." });
  }
});

app.get("/api/author-approve", (req, res) => {
  const { id } = req.query;
  if (!id) {
    return res.status(400).send("Missing request id.");
  }

  const requests = loadRequests();
  const request = requests.find((item) => item.id === id);
  if (!request) {
    return res.status(404).send("Author request not found.");
  }

  request.status = "approved";
  request.approvedAt = new Date().toISOString();
  saveRequests(requests);

  return res.send(`
    <html>
      <head><title>Author Approved</title></head>
      <body style="font-family: Arial, sans-serif; padding: 24px;">
        <h1>Author Request Approved</h1>
        <p>The author request for <strong>${request.email}</strong> has been approved.</p>
        <p>The user will be marked as an author when they next sign in.</p>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Author email API listening on port ${port}`);
});
