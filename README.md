# 🚀 WalletKit - Modern Web3 Wallet Connection

A beautiful, modern Web3 wallet connection application built with Next.js, Tailwind CSS, and Reown AppKit (formerly WalletConnect). Features a stunning UI with glass morphism effects, gradient animations, and seamless wallet integration.

![WalletKit Preview](https://img.shields.io/badge/Status-Live-brightgreen) ![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4.0-38bdf8)

## ✨ Features

### 🎨 **Modern UI/UX**
- **Glass Morphism Design** - Beautiful translucent cards with backdrop blur effects
- **Gradient Animations** - Smooth animated gradients throughout the interface
- **Responsive Design** - Mobile-first approach that works on all devices
- **Dark/Light Mode** - Automatic theme detection with smooth transitions
- **Custom Animations** - Fade-in, slide-in, and pulse animations for enhanced UX

### 🔗 **Wallet Integration**
- **Multi-Chain Support** - Ethereum, Base, and other popular networks
- **Secure Connections** - Industry-standard security protocols
- **Real-time Updates** - Live connection status and wallet information
- **Multiple Wallet Support** - MetaMask, WalletConnect, Coinbase Wallet, and more
- **Easy Disconnect** - One-click wallet disconnection

### 🛠️ **Technical Features**
- **Next.js 15** - Latest version with App Router
- **TypeScript** - Full type safety
- **Tailwind CSS 4** - Modern utility-first CSS framework
- **Reown AppKit** - Robust wallet connection infrastructure
- **SSR Support** - Server-side rendering with proper hydration
- **Performance Optimized** - Fast loading and smooth interactions

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun
- A Reown Project ID (get one at [Reown Cloud](https://cloud.reown.com))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/thekera404/AppKit.git
   cd appkit
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_PROJECT_ID=your_reown_project_id_here
   ```

   > **Get your Project ID:** Visit [Reown Cloud](https://cloud.reown.com), create a new project, and copy your Project ID.

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
appkit/
├── app/
│   ├── globals.css          # Global styles with custom animations
│   ├── layout.tsx           # Root layout with providers
│   └── page.tsx             # Main landing page
├── config/
│   └── index.tsx            # Wagmi and AppKit configuration
├── context/
│   └── index.tsx            # React context providers
├── public/                  # Static assets
├── .env.local              # Environment variables (create this)
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## 🔧 Configuration

### Supported Networks

The application currently supports:
- **Ethereum Mainnet**
- **Base**

To add more networks, edit `config/index.tsx`:

```typescript
import { arbitrum, polygon } from "@reown/appkit/networks";

export const networks = [mainnet, base, arbitrum, polygon];
```

### Customizing the UI

The design system is built with CSS custom properties. Modify `app/globals.css` to customize:

- **Colors:** Update the `:root` variables
- **Animations:** Modify the `@keyframes` definitions
- **Glass Effects:** Adjust the `.glass` class properties

## 🎯 Usage

### Basic Wallet Connection

```typescript
import { useAccount, useDisconnect } from "wagmi"
import { useAppKit } from "@reown/appkit/react"

function WalletButton() {
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const { open } = useAppKit()

  return (
    <div>
      {isConnected ? (
        <div>
          <p>Connected: {address}</p>
          <button onClick={() => disconnect()}>Disconnect</button>
        </div>
      ) : (
        <button onClick={() => open()}>Connect Wallet</button>
      )}
    </div>
  )
}
```

### Checking Connection Status

```typescript
import { useAccount } from "wagmi"

function ConnectionStatus() {
  const { address, isConnected, isConnecting } = useAccount()

  if (isConnecting) return <div>Connecting...</div>
  if (isConnected) return <div>Connected to {address}</div>
  return <div>Disconnected</div>
}
```

## 🎨 Design System

### Color Palette

```css
/* Light Mode */
--primary: #3b82f6        /* Blue */
--secondary: #f1f5f9      /* Light Gray */
--accent: #8b5cf6         /* Purple */

/* Dark Mode */
--primary: #3b82f6        /* Blue */
--secondary: #1e293b      /* Dark Gray */
--accent: #8b5cf6         /* Purple */
```

### Custom Classes

- `.glass` - Glass morphism effect
- `.gradient-primary` - Blue to purple gradient
- `.gradient-secondary` - Cyan to blue gradient
- `.gradient-accent` - Purple to pink gradient
- `.animate-fade-in` - Fade in animation
- `.animate-slide-in` - Slide in animation

## 📱 Responsive Design

The application is built with a mobile-first approach:

- **Mobile:** 320px - 768px
- **Tablet:** 768px - 1024px
- **Desktop:** 1024px+

All components automatically adapt to different screen sizes using Tailwind's responsive utilities.

## 🔒 Security

- **Environment Variables:** Sensitive data is stored in environment variables
- **Client-Side Only:** Wallet connections happen entirely on the client
- **No Private Keys:** The application never handles or stores private keys
- **Secure Protocols:** Uses industry-standard wallet connection protocols

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy!

### Other Platforms

The application can be deployed to any platform that supports Next.js:

```bash
npm run build
npm start
```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

### Adding New Features

1. **New Components:** Add to the `app/` directory
2. **Styling:** Use Tailwind classes or extend `globals.css`
3. **Wallet Logic:** Utilize Wagmi hooks in your components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org) - The React framework for production
- [Reown AppKit](https://docs.reown.com/appkit) - Wallet connection infrastructure
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- [Wagmi](https://wagmi.sh) - React hooks for Ethereum
- [Vercel](https://vercel.com) - Deployment platform

## 📞 Support

If you have any questions or need help:

1. Check the [Reown Documentation](https://docs.reown.com)
2. Visit the [Next.js Documentation](https://nextjs.org/docs)
3. Open an issue in this repository

---

**Built with ❤️ using Next.js, Tailwind CSS, and Reown AppKit**
