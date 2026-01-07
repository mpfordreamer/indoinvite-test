# Monly - Personal Finance Tracker

A modern personal finance management application built with Next.js 16, React 19, and TailwindCSS 4.

## Features

- 📊 **Dashboard** - Overview of transactions, income, and expenses
- 💰 **Transaction Management** - Create, edit, and delete transactions
- 📂 **Categories** - Pemasukan (Income) & Pengeluaran (Expense)
- 💳 **Wallet Support** - Cash, Bank, E-Wallet
- 📱 **Responsive Design** - Works on desktop and mobile
- 🔄 **Offline Mode** - Data persisted to localStorage when backend is unavailable
- ⚡ **Smart Caching** - React Query with optimized cache settings

## Tech Stack

- **Framework**: Next.js 16.1.1 (App Router)
- **UI Library**: React 19
- **Styling**: TailwindCSS 4
- **State Management**: TanStack React Query
- **Form Handling**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Icons**: Lucide React

## Prerequisites

- Node.js 18.x or higher
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mpfordreamer/indoinvite-test.git
   cd indoinvite-test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## Build for Production

```bash
npm run build
npm start
```

## Default Login Credentials

For testing purposes:
- **Email**: user@user.com
- **Password**: user

## Project Structure

```
monly-frontend/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   │   ├── features/     # Feature-specific components
│   │   └── ui/           # Reusable UI components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── services/         # API service layer
│   └── types/            # TypeScript type definitions
├── public/               # Static assets
└── package.json
```

## Environment Variables

Create a `.env.local` file (optional):

```env
NEXT_PUBLIC_API_URL=/api
```

## License

MIT
