'use server'

import { db } from '@/lib/db'
import { inquiries } from '@/lib/db/schema'
import { sendCustomerConfirmationEmail, sendAdminNotificationEmail } from '@/lib/email'
import { eq } from 'drizzle-orm'

export interface SubmitInquiryInput {
  name: string
  email: string
  company: string
  country: string
  phone?: string
  destinationCountries: string[]
  requestedVolume?: string
  preferredVarieties: string[]
  message?: string
}

export async function submitInquiry(input: SubmitInquiryInput) {
  try {
    // Validation
    if (!input.name || !input.email || !input.company || !input.country) {
      return {
        success: false,
        error: 'Missing required fields',
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(input.email)) {
      return {
        success: false,
        error: 'Invalid email address',
      }
    }

    // Insert into database
    const [inquiry] = await db
      .insert(inquiries)
      .values({
        name: input.name,
        email: input.email,
        company: input.company,
        country: input.country,
        phone: input.phone,
        destinationCountries: JSON.stringify(input.destinationCountries),
        requestedVolume: input.requestedVolume,
        preferredVarieties: JSON.stringify(input.preferredVarieties),
        message: input.message,
        emailSent: 'false',
      })
      .returning()

    // Send emails asynchronously (don't wait for them)
    Promise.all([
      sendCustomerConfirmationEmail({
        name: input.name,
        email: input.email,
        company: input.company,
        country: input.country,
        message: input.message,
      }),
      sendAdminNotificationEmail({
        name: input.name,
        email: input.email,
        company: input.company,
        country: input.country,
        message: input.message,
      }),
    ])
      .then(() => {
        // Update inquiry to mark emails as sent
        db.update(inquiries)
          .set({ emailSent: 'true', updatedAt: new Date() })
          .where(eq(inquiries.id, inquiry.id))
          .catch((error) => console.error('Failed to update email sent status:', error))
      })
      .catch((error) => console.error('Failed to send emails:', error))

    return {
      success: true,
      message: 'Inquiry submitted successfully',
      inquiryId: inquiry.id,
    }
  } catch (error) {
    console.error('Error submitting inquiry:', error)
    return {
      success: false,
      error: 'Failed to submit inquiry. Please try again later.',
    }
  }
}

export async function getInquiries() {
  try {
    const allInquiries = await db.select().from(inquiries)
    return {
      success: true,
      data: allInquiries,
    }
  } catch (error) {
    console.error('Error fetching inquiries:', error)
    return {
      success: false,
      error: 'Failed to fetch inquiries',
    }
  }
}

export async function updateInquiryStatus(inquiryId: string, status: string) {
  try {
    await db.update(inquiries).set({ status: status as any }).where(eq(inquiries.id, inquiryId))
    return {
      success: true,
      message: 'Inquiry status updated',
    }
  } catch (error) {
    console.error('Error updating inquiry status:', error)
    return {
      success: false,
      error: 'Failed to update inquiry status',
    }
  }
}

export async function deleteInquiry(inquiryId: string) {
  try {
    await db.delete(inquiries).where(eq(inquiries.id, inquiryId))
    return {
      success: true,
      message: 'Inquiry deleted',
    }
  } catch (error) {
    console.error('Error deleting inquiry:', error)
    return {
      success: false,
      error: 'Failed to delete inquiry',
    }
  }
}
