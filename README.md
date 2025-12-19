# VerveAI SaaS Base Template

A high-performance, dark-mode minimalist SaaS foundation built with **Next.js 15 (App Router)** and the **Firebase Suite**. Designed for rapid deployment of AI-driven applications with integrated billing and multi-layer administration.

## 🚀 Features

- **Next.js 15 App Router**: Leveraging the latest React features for speed and SEO.
- **Firebase Auth & Firestore**: Real-time authentication and database integration.
- **Stripe Integration**: Built-in support for the "Run Payments with Stripe" Firebase Extension.
- **Subscription-Aware Auth**: Real-time synchronization of user subscription status across the UI.
- **Dual-Layer Admin**:
  - **Agency Admin**: Global monitoring of organizations, MRR, and token usage.
  - **Client Admin**: Workspace-level management for team members and billing.
- **SubscriptionGate**: A modular component to protect premium features.
- **AI Usage Tracking**: Integrated utility for logging token consumption.
- **Ultra-Modern UI**: Dark-mode minimalist aesthetic using Tailwind CSS and Lucide React.

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Authentication**: [Firebase Auth](https://firebase.google.com/docs/auth)
- **Database**: [Firestore](https://firebase.google.com/docs/firestore)
- **Payments**: [Stripe](https://stripe.com/) via Firebase Extensions
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

## 🏁 Getting Started

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd VerveAI-SaaS-Base-Template
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file and add your Firebase credentials:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Run Development Server
```bash
npm run dev
```

## 🏗 Architecture Strategy

The template follows a "Firestore-first" billing strategy. The UI listens to the `/customers/{uid}/subscriptions` collection, which is automatically populated by the Stripe Firebase Extension. This ensures that the UI always reflects the actual payment status without manual API calls.

## 📞 Support & Community

Built by the VerveAI Engineering Team. For support, visit [verveai.co](https://verveai.co).

---
**Version**: 1.0.0  
**License**: MIT
