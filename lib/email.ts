import nodemailer from 'nodemailer'

// Create email transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: process.env.SMTP_USER && process.env.SMTP_PASSWORD ? {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  } : undefined,
})

export interface ContactEmailData {
  name: string
  email: string
  company: string
  country: string
  message?: string
}

// Send confirmation email to customer
export async function sendCustomerConfirmationEmail(data: ContactEmailData) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@origin-coffee.com',
      to: data.email,
      subject: 'We Received Your Coffee Inquiry - Origin Coffee',
      html: `
        <div style="font-family: 'Cormorant Garamond', Georgia, serif; max-width: 600px; margin: 0 auto; color: #2D2520; background: #F9F8F6; padding: 40px;">
          <h1 style="color: #C9B59C; font-size: 32px; margin-bottom: 20px;">Thank You</h1>
          
          <p style="font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
            Dear <strong>${data.name}</strong>,
          </p>
          
          <p style="font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
            We've received your inquiry for premium Ethiopian coffee. Our team is reviewing your request and will be in touch shortly with information tailored to your needs.
          </p>
          
          <div style="background: #EFE9E3; border-left: 4px solid #C9B59C; padding: 20px; margin: 30px 0;">
            <p style="margin: 5px 0;"><strong>Company:</strong> ${data.company}</p>
            <p style="margin: 5px 0;"><strong>Country:</strong> ${data.country}</p>
          </div>
          
          <p style="font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
            If you have any additional questions in the meantime, please don't hesitate to reach out.
          </p>
          
          <p style="font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
            Best regards,<br/>
            <strong style="color: #C9B59C;">Origin Coffee Export Team</strong>
          </p>
          
          <hr style="border: none; border-top: 1px solid #C9B59C; opacity: 0.3; margin: 40px 0;" />
          <p style="font-size: 12px; color: #6B6560; text-align: center; margin: 20px 0;">
            This is an automated message. Please do not reply to this email.
          </p>
        </div>
      `,
    })
    return { success: true }
  } catch (error) {
    console.error('Error sending customer confirmation email:', error)
    return { success: false, error: (error as Error).message }
  }
}

// Send admin notification email
export async function sendAdminNotificationEmail(data: ContactEmailData) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@origin-coffee.com',
      to: process.env.ADMIN_EMAIL || 'admin@origin-coffee.com',
      subject: `New B2B Inquiry: ${data.company}`,
      html: `
        <div style="font-family: 'Cormorant Garamond', Georgia, serif; max-width: 600px; margin: 0 auto; color: #333; background: #f9f9f9; padding: 40px;">
          <h1 style="color: #C9B59C; font-size: 28px; margin-bottom: 20px;">New B2B Coffee Inquiry</h1>
          
          <div style="background: white; border-left: 4px solid #C9B59C; padding: 20px; margin: 20px 0;">
            <p><strong>Contact Name:</strong> ${data.name}</p>
            <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
            <p><strong>Company:</strong> ${data.company}</p>
            <p><strong>Country:</strong> ${data.country}</p>
          </div>
          
          ${data.message ? `
            <div style="background: #f0f0f0; padding: 20px; margin: 20px 0;">
              <p><strong>Message:</strong></p>
              <p>${data.message.replace(/\n/g, '<br>')}</p>
            </div>
          ` : ''}
          
          <p style="margin-top: 30px;">
            <a href="${process.env.ADMIN_DASHBOARD_URL || 'http://localhost:3000/admin/inquiries'}" style="background: #C9B59C; color: #F9F8F6; padding: 12px 24px; text-decoration: none; display: inline-block; border-radius: 4px; font-weight: bold;">View in Dashboard</a>
          </p>
        </div>
      `,
    })
    return { success: true }
  } catch (error) {
    console.error('Error sending admin notification email:', error)
    return { success: false, error: (error as Error).message }
  }
}
