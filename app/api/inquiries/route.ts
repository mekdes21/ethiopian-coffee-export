import { db } from '@/lib/db'
import { inquiries } from '@/lib/db/schema'
import { sendCustomerConfirmationEmail, sendAdminNotificationEmail } from '@/lib/email'
import { NextRequest, NextResponse } from 'next/server'
import { eq } from 'drizzle-orm'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validation
    const { name, email, company, country, phone, destinationCountries, requestedVolume, preferredVarieties, message } = body

    if (!name || !email || !company || !country) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Insert into database
    const [inquiry] = await db
      .insert(inquiries)
      .values({
        name,
        email,
        company,
        country,
        phone,
        destinationCountries: JSON.stringify(destinationCountries || []),
        requestedVolume,
        preferredVarieties: JSON.stringify(preferredVarieties || []),
        message,
        emailSent: 'false',
      })
      .returning()

    // Send emails asynchronously
    Promise.all([
      sendCustomerConfirmationEmail({ name, email, company, country, message }),
      sendAdminNotificationEmail({ name, email, company, country, message }),
    ])
      .then(() => {
        db.update(inquiries)
          .set({ emailSent: 'true', updatedAt: new Date() })
          .where(eq(inquiries.id, inquiry.id))
          .catch((error) => console.error('Failed to update email sent status:', error))
      })
      .catch((error) => console.error('Failed to send emails:', error))

    return NextResponse.json(
      {
        success: true,
        message: 'Inquiry submitted successfully',
        inquiryId: inquiry.id,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error submitting inquiry:', error)
    return NextResponse.json(
      { error: 'Failed to submit inquiry' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const allInquiries = await db.select().from(inquiries)
    return NextResponse.json(allInquiries)
  } catch (error) {
    console.error('Error fetching inquiries:', error)
    return NextResponse.json(
      { error: 'Failed to fetch inquiries' },
      { status: 500 }
    )
  }
}
