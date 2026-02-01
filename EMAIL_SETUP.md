# Email Server Setup Guide

I have configured the backend to send emails using your SMTP credentials.

## 1. Configuration
A `.env` file has been created in the root directory with the following structure:
```env
SMTP_HOST=mail.decodeminds.in
SMTP_PORT=465
SMTP_USER=connect@decodeminds.in
SMTP_PASS=connectK@108
```
**IMPORTANT:** Please open `d:\code\design-studio\.env` and replace `connectK@108` with your *actual* email password if it is different.

## 2. Running the Server
The secure email sending requires a backend server to be running.
open a **new terminal** and run:

```bash
npm run start:server
```
(Or `node server.cjs`)

You should see:
> Server running on http://localhost:3000
> Server is ready to take our messages

## 3. Testing
1. Ensure the frontend is running (`npm run dev`).
2. Go to the **Booking** page.
3. Fill out the Intake Form.
4. Click Submit.
5. You should see a success toast notification, and the server terminal will log "Message sent".

## Technical Details
- **Backend**: `server.js` (Express + Nodemailer)
- **Frontend**: `IntakeForm.tsx` (Sends POST request to localhost:3000)
- **Security**: Credentials are stored in `.env` and not hardcoded in the codebase.
