"use client"

import { useEffect, useState } from "react"
import { MaynstaLogo } from "@/components/maynsta-logo"
import { ProductCard } from "@/components/product-card"
import { MessageSquare, DollarSign, CheckSquare, Sparkles } from "lucide-react"

export default function Home() {
  const [showContent, setShowContent] = useState(false)
  const [showLogo, setShowLogo] = useState(true)

  useEffect(() => {
    // Show logo animation
    const logoTimer = setTimeout(() => {
      setShowLogo(false)
      setShowContent(true)
    }, 2000)

    return () => clearTimeout(logoTimer)
  }, [])

  const products = [
    {
      name: "Taks",
      description: "Streamline your task management with intelligent prioritization and team collaboration.",
      details:
        "Taks helps teams organize, prioritize, and complete tasks efficiently. With smart automation and real-time collaboration features, you can focus on what matters most.",
      url: "task.maynsta.com",
      icon: <CheckSquare className="h-6 w-6" />,
    },
    {
      name: "Talk",
      description: "Connect with your team through seamless communication and instant messaging.",
      details:
        "Talk brings your team together with real-time messaging, video calls, and file sharing. Stay connected and productive no matter where you are.",
      url: "talk.maynsta.com",
      icon: <MessageSquare className="h-6 w-6" />,
    },
    {
      name: "Finance",
      description: "Manage your finances with powerful analytics and automated reporting tools.",
      details:
        "Finance provides comprehensive financial management with automated invoicing, expense tracking, and detailed analytics to help you make informed decisions.",
      url: "finance.maynsta.com",
      icon: <DollarSign className="h-6 w-6" />,
    },
    {
      name: "Choise",
      description: "Make better decisions with AI-powered insights and collaborative decision-making.",
      details:
        "Choise leverages artificial intelligence to help teams make data-driven decisions faster. Collaborate, analyze, and choose the best path forward.",
      url: "choise.maynsta.com",
      icon: <Sparkles className="h-6 w-6" />,
    },
  ]

  if (showLogo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <MaynstaLogo size={120} animated />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {showContent && (
        <div className="fade-in-up">
          {/* Header */}
          <header className="border-b border-border bg-card">
            <div className="container mx-auto px-4 py-6">
              <div className="flex items-center gap-4">
                <MaynstaLogo size={48} />
                <h1 className="text-4xl font-bold text-foreground">Maynsta</h1>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="container mx-auto px-4 py-12">
            <div className="mb-12 text-center">
              <h2 className="text-5xl font-bold text-foreground mb-4 text-balance">Your Complete Business Suite</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Discover our powerful tools designed to help your team collaborate, communicate, and succeed.
              </p>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {products.map((product, index) => (
                <div key={product.name} className="fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t border-border mt-20 py-8">
            <div className="container mx-auto px-4 text-center text-muted-foreground">
              <p>© 2025 Maynsta. All rights reserved.</p>
            </div>
          </footer>
        </div>
      )}
    </div>
  )
}
