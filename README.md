# Vital Drops - Blood Donation Management System

Vital Drops is a blockchain-powered blood donation management platform that leverages Algorand technology to create NFTs for blood packets, ensuring transparency and traceability in the blood supply chain.

## Project Structure

```
vital-drops/
├── app/                    # Next.js 15 application (Frontend)
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   └── ...                # Other pages
├── backend/               # Express.js backend
│   ├── controllers/       # Request handlers
│   ├── models/            # Data models
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   └── ...                # Other backend files
├── components/            # Reusable React components
├── lib/                   # Utility functions and API helpers
└── ...
```

## Features

- **Blockchain Integration**: Algorand-powered NFTs for blood packet tracking
- **Role-based Dashboards**: Separate interfaces for donors, recipients, and hospitals
- **Real-time Tracking**: Monitor blood packets from donation to utilization
- **Smart Contracts**: Automated verification and record-keeping
- **AI-Powered Insights**: Predictive analytics for demand forecasting

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd vital-drops
```

2. Install dependencies
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

3. Set up environment variables
```bash
# Frontend (in root directory)
cp .env.example .env.local
```

```bash
# Backend (in backend directory)  
cd backend
cp .env.example .env
```

4. Start the development servers
```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
cd ..
npm run dev
```

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (with in-memory fallback)
- **Blockchain**: Algorand, Smart Contracts
- **Styling**: Tailwind CSS, Radix UI
- **Deployment**: Vercel (Frontend), Render (Backend)

##  Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
