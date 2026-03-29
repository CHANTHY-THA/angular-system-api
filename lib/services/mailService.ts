import * as nodemailer from 'nodemailer';
import * as dotenv from 'dotenv';
import { EmailModel } from '../model/EmailModel';
dotenv.config();

export const sendRequestHtml = (email: EmailModel) => {
  return `
    <div style="font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;">
      <p style="color:gray; font-size: 16px; font-weight:bold;">Booking System account</p>
      <p style="color:#0078D4; font-size: 25px;">Request Reject Billing <strong>${email.invoiceNumber}</strong></p>
      <p>Reason: ${email.message}</p>
      <p>You can go to booking or click the link below to Approve Reject Billing <a href="${email.url}">Approve Reject Billing</a></p> 
      <br>
    
      Thanks,<br>
      The Booking System account team
    </div>
`;
}

export const sendReturnHtml = (invoiceNumber: string) => {
  return `
    <div style="font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;">
      <p style="color:gray; font-size: 16px; font-weight:bold;">Booking System account</p>
      <p style="color:#0078D4; font-size: 45px;">Your billing was rejected</p>
      <p>Please review your billing invoice <strong>${invoiceNumber}</strong></p>
      <br>
    
      Thanks,<br>
      The Booking System account team
    </div>
`;
}

export const sendMail = async (email: EmailModel): Promise<void> => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      }
    });

    let subject = "Request Reject The billing invoice";
    let htmlTemplate: any;
    if (email.htmlTemplate == "sendRequestHtml") {
      htmlTemplate = sendRequestHtml(email);
    }else {
      htmlTemplate = sendReturnHtml(email.invoiceNumber);
      subject = subject + " is approved";
    }

    const mailOptions = {
      from: `Booking account team <${process.env.EMAIL_USER}>`,
      to: email.to,
      cc: email.cc,
      subject: subject,
      html: htmlTemplate
    };

    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully to:', email.to);
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email. Please check the configuration and try again.');
  }
};