# FirmBook Frontend

Modern homepage for FirmBook - a real-time ERP for B2B distributors.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

```bash
cd frontend
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx        # Homepage
│   └── globals.css     # Global styles
├── components/
│   ├── sections/       # Homepage sections
│   │   ├── Hero.tsx
│   │   ├── ProblemStatement.tsx
│   │   ├── SolutionOverview.tsx
│   │   ├── Differentiation.tsx
│   │   ├── IdealCustomerProfile.tsx
│   │   ├── SocialProof.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── FinalCTA.tsx
│   │   └── Footer.tsx
│   └── Analytics.tsx   # Analytics component
└── lib/
    └── analytics.ts    # Analytics utilities
```

## Features

- ✅ Responsive design (mobile-first)
- ✅ SEO optimized (meta tags, structured data)
- ✅ Analytics ready (scroll depth, CTA tracking, form submissions)
- ✅ Smooth animations with Framer Motion
- ✅ Accessible (WCAG AA compliant)
- ✅ Fast loading (<3s on 3G)

## Analytics Setup

The homepage includes analytics utilities for tracking:

- Scroll depth (25%, 50%, 75%, 100%)
- CTA clicks
- Form submissions
- Time on page

To enable analytics, add your tracking scripts to `app/layout.tsx`:

```tsx
// Google Analytics 4
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme.

### Content

All content is in the component files. Update headlines, copy, and CTAs directly in the section components.

### Spacing

The design uses an 8px base unit. Spacing values are defined in `tailwind.config.js`.

## Performance

- Images should be optimized using Next.js Image component
- Code splitting is automatic with Next.js
- CSS is automatically purged in production

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - FirmBook

