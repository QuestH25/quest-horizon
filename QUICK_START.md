# Quick Start - 5 Minute Setup

## Minimum Required Steps to Get Started:

### 1. Update WhatsApp Number
**File:** `components/whatsapp-button.tsx` (Line 17)
```tsx
const whatsappNumber = "+212XXXXXXXXX" // Your number here
```

### 2. Add Environment Variables
Create `.env.local` file in your project root:

```env
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxx
RESEND_API_KEY=re_xxxxxxxxxx
```

### 3. Update Admin Email
**File:** `app/api/send-contact-email/route.ts` (Line 47)
```tsx
to: ["your-email@yourdomain.com"],
```

### 4. Test Locally
```bash
npm install
npm run dev
```

Open: http://localhost:3000

### 5. Deploy to Vercel
```bash
# Connect to GitHub, then:
vercel --prod
```

Done! Your site is live.

For full configuration details, see `SETUP_GUIDE.md`
