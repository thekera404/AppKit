'use client'

import { useAccount, useDisconnect } from "wagmi"
import { modal } from "@/context"
import { useState, useEffect } from "react"

export default function Home() {
  const { address, isConnected, isConnecting } = useAccount()
  const { disconnect } = useDisconnect()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const features = [
    {
      title: "Secure Connections",
      description: "Connect with confidence using industry-standard security protocols",
      icon: "🔒"
    },
    {
      title: "Multi-Chain Support",
      description: "Support for Ethereum, Base, and other popular networks",
      icon: "⛓️"
    },
    {
      title: "Easy Integration",
      description: "Simple and intuitive wallet connection experience",
      icon: "🚀"
    },
    {
      title: "Real-time Updates",
      description: "Live balance and transaction updates across all networks",
      icon: "⚡"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Navigation */}
      <nav className="relative z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">W</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              WalletKit
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            {isConnected ? (
              <div className="flex items-center space-x-3">
                <div className="glass rounded-lg px-4 py-2">
                  <span className="text-sm font-medium text-green-600 dark:text-green-400">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </span>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-all duration-200 hover:scale-105"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={() => modal.open()}
                disabled={isConnecting}
                className="px-6 py-2 gradient-primary text-white rounded-lg font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnecting ? "Connecting..." : "Connect Wallet"}
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-gradient">
                Connect Your Wallet
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Experience the future of Web3 with our secure, fast, and user-friendly wallet connection platform
            </p>
            
            {!isConnected ? (
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={() => modal.open()}
                  disabled={isConnecting}
                  className="px-8 py-4 gradient-primary text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px]"
                >
                  {isConnecting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Connecting...</span>
                    </div>
                  ) : (
                    "Get Started"
                  )}
                </button>
                <button className="px-8 py-4 glass rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105">
                  Learn More
                </button>
              </div>
            ) : (
              <div className="glass rounded-2xl p-8 max-w-md mx-auto">
                <div className="flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full mx-auto mb-4">
                  <span className="text-2xl">✅</span>
                </div>
                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                  Wallet Connected!
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Your wallet is successfully connected and ready to use.
                </p>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
                  <p className="text-sm font-mono text-gray-800 dark:text-gray-200">
                    {address}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Why Choose WalletKit?
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Built with modern technology and security best practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="glass rounded-3xl p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="animate-fade-in">
                <div className="text-4xl md:text-5xl font-bold gradient-primary bg-clip-text text-transparent mb-2">
                  10M+
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-lg">Wallets Connected</p>
              </div>
              <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="text-4xl md:text-5xl font-bold gradient-secondary bg-clip-text text-transparent mb-2">
                  50+
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-lg">Supported Networks</p>
              </div>
              <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="text-4xl md:text-5xl font-bold gradient-accent bg-clip-text text-transparent mb-2">
                  99.9%
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-lg">Uptime</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        {!isConnected && (
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="text-center glass rounded-3xl p-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Ready to Get Started?
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                Join millions of users who trust WalletKit for their Web3 journey
              </p>
              <button
                onClick={() => modal.open()}
                disabled={isConnecting}
                className="px-10 py-4 gradient-primary text-white rounded-xl font-semibold text-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnecting ? "Connecting..." : "Connect Your Wallet Now"}
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-md"></div>
              <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                WalletKit
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Built with ❤️ using Next.js, Tailwind CSS, and Reown AppKit
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
