const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// SMTP Configuration
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '465'),
    secure: process.env.SMTP_PORT === '465',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    },
    tls: {
        // Do not fail on invalid certs
        rejectUnauthorized: false
    }
});

// Verify connection configuration
transporter.verify(function (error, success) {
    if (error) {
        console.error("--- SMTP CONNECTION ERROR ---");
        console.error("Error Detail:", error);
        console.error("Host:", process.env.SMTP_HOST);
        console.error("Port:", process.env.SMTP_PORT);
        console.error("User:", process.env.SMTP_USER);
        console.error("-----------------------------");
    } else {
        console.log("SUCCESS: SMTP server is ready to take our messages");
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK', serverTime: new Date().toISOString() });
});

// Email Endpoint
app.post('/api/send-booking', async (req, res) => {
    try {
        const data = req.body;

        console.log("Received booking data:", data);

        // Format the email body
        const mailOptions = {
            from: '"DecodeMinds Website" <connect@decodeminds.in>',
            to: 'connect@decodeminds.in, connectdecodeminds@gmail.com',
            subject: `New Discovery Call Request: ${data.fullName || 'Client'}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; padding: 25px; color: #374151;">
                    <h2 style="color: #2A9D8F; margin-top: 0; border-bottom: 2px solid #2A9D8F; padding-bottom: 10px;">New Discovery Call Request</h2>
                    <p style="font-size: 14px; color: #6b7280;">Received on: ${new Date().toLocaleString()}</p>
                    
                    <h3 style="background-color: #f3f4f6; padding: 10px; border-radius: 6px; font-size: 16px;">Client Profile</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr><td style="padding: 5px 0; font-weight: bold; width: 40%;">Full Name:</td><td>${data.fullName}</td></tr>
                        <tr><td style="padding: 5px 0; font-weight: bold;">Age:</td><td>${data.age}</td></tr>
                        <tr><td style="padding: 5px 0; font-weight: bold;">Location:</td><td>${data.location}</td></tr>
                        <tr><td style="padding: 5px 0; font-weight: bold;">Occupation:</td><td>${data.occupation}</td></tr>
                        <tr><td style="padding: 5px 0; font-weight: bold;">Counseling For:</td><td>${data.counselingFor}</td></tr>
                    </table>

                    <h3 style="background-color: #f3f4f6; padding: 10px; border-radius: 6px; font-size: 16px; margin-top: 20px;">Support Area</h3>
                    <p><strong>Primary Interest:</strong> ${data.serviceArea}</p>
                    
                    ${data.specificQuestions ? `
                    <h3 style="background-color: #f3f4f6; padding: 10px; border-radius: 6px; font-size: 16px; margin-top: 20px;">Specific Questions</h3>
                    <p style="background-color: #fffbeb; padding: 10px; border-left: 4px solid #f59e0b;">${data.specificQuestions}</p>
                    ` : ''}

                    <h3 style="background-color: #f3f4f6; padding: 10px; border-radius: 6px; font-size: 16px; margin-top: 20px;">Readiness Check</h3>
                    <ul style="padding-left: 20px;">
                        <li>Commitment Level (1-10): <strong>${data.commitmentScale || 'N/A'}</strong></li>
                        <li>Open to Assessments: <strong>${data.openToAssessments}</strong></li>
                        <li>Accepted Terms: <strong>Yes</strong></li>
                    </ul>

                    <div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #e5e7eb; font-size: 11px; color: #9ca3af; text-align: center;">
                        This is an automated notification from the Decode Minds Website.
                    </div>
                </div>
            `
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);
        console.log("Message sent: %s", info.messageId);

        res.status(200).json({ success: true, message: 'Booking request sent successfully', messageId: info.messageId });
    } catch (error) {
        console.error("--- SERVER ERROR ---");
        console.error("Error processing booking:", error);
        console.error("---------------------");
        res.status(500).json({ success: false, message: 'Failed to send booking request', error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
