# Gmail API Setup Guide

## How to Set Up Gmail for Your Contact Form

### Step 1: Enable 2-Factor Authentication (Required)
1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Click **Security** in the left sidebar
3. Enable **2-Step Verification** (if not already enabled)

### Step 2: Generate an App Password
1. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
2. Select **App**: Mail
3. Select **Device**: Windows Computer (or your device)
4. Google will generate a **16-character password**
5. Copy this password

### Step 3: Update .env.local
Open `.env.local` and fill in:
```
GMAIL_USER=your_gmail@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
CONTACT_EMAIL_TO=gulatikaran99@gmail.com
```

Replace:
- `your_gmail@gmail.com` = Your Gmail address
- `xxxx xxxx xxxx xxxx` = The 16-character app password from Step 2
- `gulatikaran99@gmail.com` = Where you want to receive messages

### Step 4: Restart the Dev Server
```
npm run dev
```

### Step 5: Test the Contact Form
1. Go to http://localhost:3000
2. Scroll to "Let's Build Together"
3. Fill in Name, Email, and Message
4. Click "Send Message"
5. You should see a success message
6. Check your email inbox for the message!

## What Happens When Someone Submits?

✅ **You receive**: Email with their name, email, and message
✅ **They receive**: Confirmation email thanking them for reaching out

## Troubleshooting

- **"Failed to send message"**: Check that `.env.local` has correct Gmail credentials
- **No email received**: Make sure 2-Factor Authentication is enabled on your Google account
- **Still not working**: Check your Gmail security settings - you may need to allow "Less secure apps"

## Security Notes

- ⚠️ Never commit `.env.local` to Git (already in `.gitignore`)
- Use App Passwords, not your actual Gmail password
- This uses SMTP with encryption (TLS)
- App passwords only work with your Gmail account
