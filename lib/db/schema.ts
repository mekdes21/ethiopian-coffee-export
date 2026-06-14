import { pgTable, text, varchar, timestamp, pgEnum } from 'drizzle-orm/pg-core'
import { createId } from '@paralleldrive/cuid2'

// Inquiry status enum
export const inquiryStatusEnum = pgEnum('inquiry_status', ['new', 'in_review', 'contacted', 'qualified', 'archived'])

// B2B Inquiries table
export const inquiries = pgTable('inquiries', {
  id: text('id')
    .primaryKey()
    .$defaultFn(() => createId()),
  
  // Contact information
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  company: varchar('company', { length: 255 }).notNull(),
  country: varchar('country', { length: 255 }).notNull(),
  
  // Business information
  destinationCountries: text('destination_countries').notNull(), // JSON array stored as text
  requestedVolume: varchar('requested_volume', { length: 255 }), // e.g. "500kg", "1-5 tons"
  preferredVarieties: text('preferred_varieties').notNull(), // JSON array
  
  // Message
  message: text('message'),
  
  // Phone optional
  phone: varchar('phone', { length: 20 }),
  
  // Status tracking
  status: varchar('status', { length: 50 }).default('new').notNull(),
  
  // System fields
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  
  // Email tracking
  emailSent: varchar('email_sent', { length: 10 }).default('false').notNull(),
})

// Coffee products table (for reference)
export const coffeeProducts = pgTable('coffee_products', {
  id: text('id')
    .primaryKey()
    .$defaultFn(() => createId()),
  
  name: varchar('name', { length: 255 }).notNull(),
  region: varchar('region', { length: 255 }).notNull(),
  altitude: varchar('altitude', { length: 50 }).notNull(),
  flavor: text('flavor').notNull(), // JSON array
  process: varchar('process', { length: 50 }).notNull(),
  harvest: varchar('harvest', { length: 50 }),
  characteristics: text('characteristics'),
  tasting: text('tasting'),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// Admin users table (for potential admin dashboard)
export const adminUsers = pgTable('admin_users', {
  id: text('id')
    .primaryKey()
    .$defaultFn(() => createId()),
  
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }),
  role: varchar('role', { length: 50 }).default('viewer').notNull(), // 'admin', 'editor', 'viewer'
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})
