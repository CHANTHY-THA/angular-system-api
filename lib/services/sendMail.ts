const { ConfidentialClientApplication } = require('@azure/msal-node');
const nodemailer = require('nodemailer');
import * as dotenv from 'dotenv';
import { EmailModel } from 'model/EmailModel';
dotenv.config();

// MSAL (Microsoft Auth Library) Config
const msalConfig = {
    auth: {
        clientId: process.env.CLIENT_ID,
        authority: 'https://login.microsoftonline.com/' + process.env.TENANT_ID,
        clientSecret: process.env.CLIENT_SECRET,
    }
};

// Initialize MSAL Confidential Client
const cca = new ConfidentialClientApplication(msalConfig);

// Get Access Token from Microsoft
async function getAccessToken() {
    const tokenRequest = {
        scopes: ['https://outlook.office365.com/.default'],
    };

    const authResult = await cca.acquireTokenByClientCredential(tokenRequest);
    return authResult.accessToken;
}

// Send Email function
export const sendMail = async (email: EmailModel): Promise<void> => {
    try {
        const accessToken = await getAccessToken();

        const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST,
            port: process.env.EMAIL_PORT,
            secure: false, // Use TLS
            auth: {
                type: 'OAuth2',
                user: process.env.EMAIL_USER,
                accessToken: accessToken,
                clientId: msalConfig.auth.clientId,
                clientSecret: msalConfig.auth.clientSecret,
                refreshToken: '', // Not needed if you use client credentials flow
            },
            tls: {
                ciphers: 'SSLv3',
                rejectUnauthorized: true
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email.to,
            cc: email.cc,
            subject: 'Test Email via OAuth2',
            // text: 'This is a test email sent via Outlook SMTP with OAuth2!',
            html: `
                <div style="font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;">
                <p style="color:gray; font-size: 16px; font-weight:bold;">Booking System account</p>
                <p style="color:#0078D4; font-size: 25px;">Request Reject Billing <strong>${email.invoiceNumber}</strong></p>
                <p>Reason: ${email.message}</p>
                <p>You can go to booking or click the link below to Approve Reject Billing <a href="${email.url}">Approve Reject Billing</a></p> 
                <br>
                
                Thanks,<br>
                The Booking System account team
                </div>
              `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent successfully:', info.messageId);
        return info.messageId;
    } catch (error) {
        console.error('Failed to send email:', error);
        return error;
    }
}
