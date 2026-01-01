# Quest & Horizon - Complete Code Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Pages & Routes](#pages--routes)
4. [Components](#components)
5. [API Routes](#api-routes)
6. [Integrations](#integrations)
7. [Data Flow](#data-flow)
8. [Key Files Explained](#key-files-explained)
9. [How to Make Changes](#how-to-make-changes)

---

## Project Overview

**Quest & Horizon** is a premium healthcare travel experience platform. It enables users to:
- Browse care packages (Assisted Stay, Premium Care, Deluxe Care)
- Book personalized healthcare travel experiences
- Make payments via Stripe (30% deposit, 70% balance)
- Receive email confirmations via Resend
- Contact the company with inquiries

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind CSS v4, Stripe, Resend

**Brand Colors:**
- Primary Teal: `#226D68`
- Secondary Orange: `#F0BE86`

---

## Project Structure

```
quest-horizon/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with metadata & SEO
│   ├── globals.css              # Global styles & animations
│   ├── page.tsx                 # Home page
│   ├── about/page.tsx           # About Us page
│   ├── accommodation/page.tsx    # Accommodation showcase
│   ├── care-packages/page.tsx    # Care packages list
│   ├── care-services/page.tsx    # Services description
│   ├── contact/page.tsx          # Contact form
│   ├── package-details/page.tsx  # Package details with calendar
│   ├── care-needs/page.tsx       # Care needs assessment form
│   ├── payment-flow/page.tsx     # Booking review & Stripe payment
│   ├── payment-confirmation/     # Confirmation after payment
│   ├── api/
│   │   ├── send-contact-email/route.ts    # Contact form emails (Resend)
│   │   ├── send-email/route.ts            # Booking confirmation emails
│   │   ├── create-payment-intent/route.ts # Stripe payment setup
│   │   └── save-booking/route.ts          # Save booking data
│   └── [page]/loading.tsx        # Loading skeletons for pages
├── components/
│   ├── header.tsx                # Navigation header
│   ├── footer.tsx                # Footer with legal links
│   ├── hero.tsx                  # Hero section on home page
│   ├── testimonials.tsx           # Director testimonials
│   ├── services.tsx               # Services cards
│   ├── trusted-partners.tsx       # Partner logos
│   ├── whatsapp-button.tsx        # Floating WhatsApp button
│   ├── payment-icons.tsx          # Payment method icons
│   └── ui/                        # shadcn/ui components
├── lib/
│   ├── stripe.ts                 # Stripe initialization
│   └── utils.ts                  # Utility functions
├── hooks/
│   ├── use-mobile.ts             # Mobile detection hook
│   └── use-toast.ts              # Toast notifications hook
├── public/
│   ├── legal/
│   │   ├── terms.pdf             # Terms & Conditions PDF
│   │   └── privacy.pdf           # Privacy Policy PDF
│   └── [images]                  # Hotel, testimonial, icon images
├── package.json                  # Dependencies
├── next.config.mjs               # Next.js config
└── postcss.config.mjs            # PostCSS config (Tailwind)
```

---

## Pages & Routes

### 1. **Home Page** (`/`)
- **File:** `app/page.tsx`
- **Components:** Hero, Services
- **Purpose:** Landing page showcasing Quest & Horizon services
- **Key Features:**
  - Hero section with "View Packages" button (links to `/care-packages`)
  - Service cards explaining 24/7 care
  - Director testimonial
  - Partner logos

### 2. **About Us** (`/about`)
- **File:** `app/about/page.tsx`
- **Purpose:** Company information and mission
- **Content:** Who we are, our mission, approach, and commitment

### 3. **Care Packages** (`/care-packages`)
- **File:** `app/care-packages/page.tsx`
- **Purpose:** Display available care packages
- **Packages:**
  - Assisted Stay: £
  - Premium Care Package: £
  - Deluxe Care & Comfort: 
- **Action:** Click "View Details" → goes to `/package-details?packageId=standard|premium|deluxe`

### 4. **Package Details** (`/package-details`)
- **File:** `app/package-details/page.tsx`
- **URL Params:** `packageId`, `startDate`, `endDate`
- **Features:**
  - Interactive calendar to select date range (start & end dates)
  - Shows selected duration in days
  - "Proceed to Booking" button links to `/care-needs?packageId=X&startDate=Y&endDate=Z`

### 5. **Care Services** (`/care-services`)
- **File:** `app/care-services/page.tsx`
- **Purpose:** Explain what healthcare services are offered
- **Content:** 24/7 nursing, medication monitoring, personal assistance, emergency response

### 6. **Accommodation** (`/accommodation`)
- **File:** `app/accommodation/page.tsx`
- **Purpose:** Show available hotels and room types
- **Content:** 4-5 star hotels  with All-Inclusive options

### 7. **Care Needs** (`/care-needs`)
- **File:** `app/care-needs/page.tsx`
- **URL Params:** `packageId`, `startDate`, `endDate`
- **Purpose:** User selects care requirements (mobility, medical conditions, special needs)
- **Action:** "Continue" button → goes to `/payment-flow?packageId=X&startDate=Y&endDate=Z&careNeeds=...`

### 8. **Payment Flow** (`/payment-flow`)
- **File:** `app/payment-flow/page.tsx`
- **URL Params:** `packageId`, `startDate`, `endDate`, `careNeeds`
- **Steps:**
  1. **Step 1:** Personal Information (name, email, phone, address)
  2. **Step 2:** Booking Review (dates, duration, package, price breakdown)
  3. **Step 3:** Payment Details (Stripe card form)
- **Pricing:** Shows total price, 30% deposit due now, 70% remaining balance
- **Stripe Integration:** Creates payment intent and processes payment

### 9. **Payment Confirmation** (`/payment-confirmation`)
- **File:** `app/payment-confirmation/page.tsx`
- **Purpose:** Success message after payment
- **Action:** Shows booking number and confirmation details

### 10. **Contact** (`/contact`)
- **File:** `app/contact/page.tsx`
- **Purpose:** Contact form for general inquiries
- **Integration:** Sends emails via Resend to admin & user

---

## Components

### Header (`components/header.tsx`)
- **Logo:** "QUEST & HORIZON" centered
- **Navigation:** 3 links left (Home, About us, Care Packages) + 3 links right (Accommodation, Care Services, Contact)
- **Behavior:** Transparent initially, orange background (#F0BE86) on scroll
- **Mobile:** Logo on left, hamburger menu on right

### Footer (`components/footer.tsx`)
- **Company Info:** "QUEST & HORIZON LTD Company number 16901900"
- **Links:** Home, About Us, Services, Contact, Accommodation, Care Packages
- **Legal Links:** Terms & Conditions, Privacy Policy (opens PDFs in new tab)
- **Coded by:** "Me WELVIK"

### Hero (`components/hero.tsx`)
- **Background:** Hotel image
- **CTA Button:** "View Packages" → `/care-packages`

### Testimonials (`components/testimonials.tsx`)
- **Title:** "A Word from our Director"
- **Content:** Director message about care services

### Services (`components/services.tsx`)
- **Cards:** 4 service cards with icons explaining offerings

### Trusted Partners (`components/trusted-partners.tsx`)
- **Logos:** Partner company logos

### WhatsApp Button (`components/whatsapp-button.tsx`)
- **Number:** +447379800990
- **Behavior:** Floating button that appears on scroll (300px+)
- **Action:** Opens WhatsApp with pre-filled message

### Payment Icons (`components/payment-icons.tsx`)
- **Logos:** Visa, Mastercard, PayPal, Discover, American Express, JCB

---

## API Routes

### 1. **POST `/api/send-contact-email`**
- **File:** `app/api/send-contact-email/route.ts`
- **Integration:** Resend
- **Purpose:** Send contact form submission emails
- **Request Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry",
    "message": "I want to know more..."
  }
  ```
- **Action:** Sends email to user confirmation + admin notification

### 2. **POST `/api/send-email`**
- **File:** `app/api/send-email/route.ts`
- **Integration:** Resend
- **Purpose:** Send booking confirmation emails after payment
- **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "bookingDetails": { ... }
  }
  ```
- **Action:** Sends confirmation to customer + admin

### 3. **POST `/api/create-payment-intent`**
- **File:** `app/api/create-payment-intent/route.ts`
- **Integration:** Stripe
- **Purpose:** Create Stripe payment intent for checkout
- **Request Body:**
  ```json
  {
    "amount": 105000,
    "email": "user@example.com",
    "packageName": "Premium Care"
  }
  ```
- **Response:** `{ clientSecret: "..." }`
- **Used in:** Payment flow step 3

### 4. **POST `/api/save-booking`**
- **File:** `app/api/save-booking/route.ts`
- **Purpose:** Save booking data to database/storage
- **Request Body:**
  ```json
  {
    "personalInfo": { ... },
    "bookingDates": { ... },
    "careNeeds": { ... },
    "paymentId": "..."
  }
  ```

---

## Integrations

### **Stripe (Payment Processing)**
- **Setup:** `lib/stripe.ts`
- **Used in:**
  - Payment flow page (card form)
  - API route: `create-payment-intent`
- **Environment Variables:**
  - `STRIPE_SECRET_KEY` (private)
  - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (public)
- **Flow:**
  1. User fills payment form in Step 3
  2. Submit → creates Stripe Payment Intent via API
  3. Stripe Elements handles card validation
  4. On success → send confirmation emails & show confirmation page

### **Resend (Email Service)**
- **Used in:**
  - Contact form submissions → `send-contact-email` API
  - Booking confirmations → `send-email` API
- **Environment Variable:**
  - `RESEND_API_KEY`
- **Email Templates:** Professional HTML emails with Quest & Horizon branding

### **WhatsApp**
- **Integration:** Simple link to WhatsApp (no API needed)
- **Number:** +447379800990
- **Component:** Floating button that appears on scroll

---

## Data Flow

### **Booking Flow:**

```
1. Home Page (/)
   ↓ Click "View Packages"
2. Care Packages (/care-packages)
   ↓ Click "View Details" on package
3. Package Details (/package-details?packageId=X)
   ↓ Select start & end dates on calendar
   ↓ Click "Proceed to Booking"
4. Care Needs (/care-needs?packageId=X&startDate=Y&endDate=Z)
   ↓ Select care requirements (mobility, conditions, etc.)
   ↓ Click "Continue"
5. Payment Flow (/payment-flow?packageId=X&startDate=Y&endDate=Z&careNeeds=...)
   ↓ Step 1: Enter personal info (name, email, phone, address)
   ↓ Step 2: Review booking (dates, package, price)
   ↓ Step 3: Enter Stripe card details
   ↓ Submit Payment
6. Stripe processes payment
   ↓ Success: Email confirmation sent
7. Payment Confirmation (/payment-confirmation)
   ↓ Show booking number & details
```

### **Contact Form Flow:**

```
Contact Page (/contact)
   ↓ Fill form (name, email, subject, message)
   ↓ Submit
   ↓ API calls /api/send-contact-email
   ↓ Resend sends 2 emails (user + admin)
   ↓ Toast notification: "Email sent successfully"
```

---

## Key Files Explained

### **app/layout.tsx**
- Root layout for entire app
- Sets SEO metadata (title, description, keywords, OpenGraph)
- Imports WhatsApp button
- Loads fonts (Geist, Geist Mono)
- Applies global CSS

### **app/globals.css**
- Global styles with Tailwind CSS v4
- Custom animations (spin-slow, float, ping-slow, gradient-shift)
- CSS custom properties for colors
- @layer directives for custom components

### **package-details/page.tsx**
- Interactive calendar component
- Date range selection (click first date = start, click second date = end)
- Shows selected dates in teal (#226D68) and orange (#F0BE86)
- Duration calculated in nights
- Passes dates to next page via URL params

### **payment-flow/page.tsx**
- Multi-step form (3 steps)
- Step 1: Personal info form
- Step 2: Booking review (displays dates, price, breakdown)
- Step 3: Stripe payment form using Stripe Elements
- Calculates: deposit (30%), remaining balance (70%)
- Creates payment intent & processes Stripe payment
- On success: calls `send-email` API for confirmation

### **api/create-payment-intent/route.ts**
- Creates Stripe payment intent
- Calculates amount from package price
- Returns clientSecret for frontend

### **api/send-contact-email/route.ts**
- Receives form data from contact page
- Sends via Resend (2 emails: user confirmation + admin notification)
- HTML email template with Quest & Horizon branding

### **lib/stripe.ts**
- Initializes Stripe with public key
- Exports stripe instance for use in components

### **components/whatsapp-button.tsx**
- Floating button component
- Appears after scrolling 300px
- Links to WhatsApp with phone number: +447379800990

### **components/header.tsx**
- Navigation with logo centered
- 3 links on each side
- Transparent background that becomes orange on scroll
- Mobile responsive with hamburger menu

### **components/footer.tsx**
- Company info with registration number
- Navigation links
- Legal links (Terms, Privacy - opens PDFs)
- Coded by WELVIK credit

---

## How to Make Changes

### **Change Package Prices**
Edit `app/payment-flow/page.tsx`, find `packageDetails` object:
```typescript
const packageDetails = {
  standard: { name: "Assisted Stay", price: 0 },  // Change price here
  premium: { name: "Premium Care Package", price: 0 },
  deluxe: { name: "Deluxe Care & Comfort", price: 0 },
}
```

### **Change WhatsApp Number**
Edit `components/whatsapp-button.tsx` line 17:
```typescript
const phoneNumber = "+447379800990"  // Change to new number
```

### **Change Brand Colors**
Edit `app/globals.css`, find CSS custom properties:
```css
:root {
  --color-primary: #226D68;    /* Change primary color */
  --color-secondary: #F0BE86;  /* Change secondary color */
}
```

### **Update Package Details/Features**
Edit `app/care-packages/page.tsx` in the packages array for description text

### **Update Hotel Information**
Edit `app/accommodation/page.tsx` to change hotel names, descriptions, or images

### **Update Email Templates**
Edit `app/api/send-contact-email/route.ts` and `app/api/send-email/route.ts` for email HTML content

### **Change Testimonial Text**
Edit `components/testimonials.tsx` for director message

### **Update Legal Documents**
Replace PDFs in `/public/legal/` folder:
- `terms.pdf` - Terms & Conditions
- `privacy.pdf` - Privacy Policy

### **Add New Pages**
1. Create `app/new-page/page.tsx`
2. Add link to header navigation in `components/header.tsx`
3. Add to footer links if needed

### **Debug Issues**
Use console logs in format:
```typescript
console.log("[v0] Variable name:", variableName)
```
Check browser console (F12) for output, then remove logs when done.

---

## Environment Variables Needed

```
# Stripe (for payments)
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Resend (for emails)
RESEND_API_KEY=...
```

Add these in Vercel project settings → Environment Variables

---

**Last Updated:** January 1, 2026
**Project:** Quest & Horizon - Premium Healthcare Travel Experiences
**Developer Credit:**Me WELVIK
