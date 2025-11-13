# OMNIA IMPIANTI - Website

Sito web professionale per Omnia Impianti, azienda specializzata in soluzioni complete per impianti fotovoltaici, elettrici, termici e idrosanitari.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Zod validation
- **State Management**: Zustand
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Backend**: Firebase (Firestore, Auth, Storage)
- **Hosting**: Vercel
- **Analytics**: Google Analytics 4

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Firebase account (for backend features)
- Vercel account (for deployment)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sviluppoai777/omniaimpianti.git
   cd omniaimpianti
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy `.env.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.example .env.local
   ```

   Required variables:
   - Firebase configuration
   - Google Analytics ID
   - Google Maps API key
   - Contact information

4. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
omniaimpianti/
├── app/                    # Next.js App Router pages
│   ├── contatti/          # Contact page
│   ├── servizi/           # Services pages
│   │   └── [slug]/        # Dynamic service pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section with form
│   ├── ServicesOverview.tsx
│   ├── WhyOmnia.tsx       # Why choose OMNIA section
│   ├── Testimonials.tsx   # Customer testimonials carousel
│   ├── Footer.tsx         # Site footer
│   └── ContactForm.tsx    # Contact form component
├── lib/                   # Utilities and helpers
│   ├── constants.ts       # App constants and data
│   └── utils.ts           # Utility functions
├── types/                 # TypeScript type definitions
│   └── index.ts
├── public/                # Static assets
│   ├── images/
│   └── videos/
└── tailwind.config.ts     # Tailwind configuration
```

## 🎨 Features Implemented (Phase 1 - MVP)

### ✅ Completed Features

- [x] Responsive Header with navigation and mobile menu
- [x] Hero section with lead capture form
- [x] Services overview section (4 services: Fotovoltaico, Elettrico, Termico, Idrico)
- [x] "Why OMNIA" section with animated counters
- [x] Testimonials carousel
- [x] Footer with contact info and social links
- [x] Individual service pages with dynamic routing
- [x] Services listing page
- [x] Contact page with form
- [x] Form validation (React Hook Form + Zod)
- [x] Responsive design (mobile-first)
- [x] SEO metadata optimization

### 🚧 In Progress (Phase 2)

- [ ] Multi-step quote configurator
- [ ] Firebase integration for lead management
- [ ] Email notifications
- [ ] Google Maps integration
- [ ] WhatsApp integration

### 📅 Planned (Phase 3-4)

- [ ] Blog system with Markdown
- [ ] Portfolio/Projects gallery
- [ ] Customer area with authentication
- [ ] Project tracking dashboard
- [ ] Ticket support system
- [ ] Payment integration (Stripe)

## 🎯 Development Roadmap

### Phase 1: MVP (✅ Completed)
- Homepage with core sections
- Service pages
- Contact form
- Responsive design

### Phase 2: Configurator (In Progress - 3 weeks)
- Multi-step quote wizard
- Service combination logic
- PDF quote generation
- Email automation

### Phase 3: Content & SEO (2 weeks)
- Case studies
- Technical blog
- Advanced SEO
- Performance optimization

### Phase 4: Customer Area (3 weeks)
- User authentication
- Project tracking
- Document management
- Support tickets

## 🚀 Deployment

### Deploy to Vercel

1. **Connect your repository to Vercel**
   ```bash
   vercel
   ```

2. **Configure environment variables in Vercel dashboard**

   Add all variables from `.env.local`

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Build for Production

```bash
npm run build
npm run start
```

## 📊 Performance Goals

- Lighthouse Score: >90 (all metrics)
- First Contentful Paint: <2s
- Core Web Vitals: All green
- Mobile-friendly: 100%

## 🔐 Security

- HTTPS with HSTS
- GDPR compliant
- Form protection (reCAPTCHA)
- Firebase security rules
- Input sanitization

## 📱 Responsive Breakpoints

- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px - 1439px
- Large Desktop: 1440px+

## 🎨 Design System

### Colors
- **Green** (#10B981): Fotovoltaico
- **Orange** (#F97316): Elettrico
- **Red** (#EF4444): Termico
- **Blue** (#3B82F6): Idrico
- **Yellow** (#FBBF24): Accent
- **Dark** (#1F2937): Text
- **Light** (#F9FAFB): Background

### Typography
- **Body**: System fonts (fallback to Inter)
- **Headings**: System fonts (fallback to Poppins)

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

This is a private project. For inquiries, contact the development team.

## 📄 License

© 2024 OMNIA IMPIANTI. All rights reserved.

## 📞 Support

For technical support or questions:
- Email: info@omniaimpianti.it
- Phone: +39 333 123 4567

---

**Built with ❤️ by the OMNIA IMPIANTI development team**
