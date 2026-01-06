"use client"

import { useState, useEffect } from "react"
import { Header } from "./components/Header"
import { BottomNav } from "./components/BottomNav"
import { Dashboard } from "./components/pages/Dashboard"
import { Auth } from "./components/pages/Auth"
import { Investments } from "./components/pages/Investments"
import { FinAI } from "./components/pages/FinAI"
import { Learn } from "./components/pages/Learn"
import { Profile } from "./components/pages/Profile"
import { Placeholder } from "./components/pages/Placeholder"
import { InvestmentDetail } from "./components/pages/InvestmentDetail"

type Page =
  | "login"
  | "dashboard"
  | "investments"
  | "finai"
  | "learn"
  | "profile"
  | "goals"
  | "planner"
  | "emi-calculator"
  | "debt-calculator"
  | "sip-calculator"
  | "tax-calculator"
  | "saved-news"
  | "watchlist"
  | "settings"
  | "help"
  | "investment-detail"

type Theme = "light" | "dark" | "default"

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("login")
  const [theme, setTheme] = useState<Theme>("default")
  const [userData, setUserData] = useState<any>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [selectedInvestmentType, setSelectedInvestmentType] = useState<string>("Stocks")

  useEffect(() => {
    // Apply theme
    const root = document.documentElement
    root.classList.remove("light", "dark", "finvise-default")

    if (theme === "default") {
      root.classList.add("finvise-default")
    } else if (theme === "dark") {
      root.classList.add("dark")
    } else {
      // Light theme is the base
      root.classList.remove("dark")
    }
  }, [theme])

  const handleLogin = (data: any) => {
    setUserData(data)
    setIsAuthenticated(true)
    setCurrentPage("dashboard")
  }

  const handleNavigate = (page: Page, investmentType?: string) => {
    if (page === "login") {
      setIsAuthenticated(false)
      setUserData(null)
    }
    if (investmentType) {
      setSelectedInvestmentType(investmentType)
    }
    setCurrentPage(page)
  }

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme)
  }

  // Placeholder configurations
  const placeholders: Record<string, { title: string; description: string; icon: string }> = {
    goals: {
      title: "Financial Goals",
      description: "Set and track your financial goals with AI-powered recommendations",
      icon: "🎯",
    },
    planner: {
      title: "Financial Planner",
      description: "Create a comprehensive financial plan tailored to your needs",
      icon: "📋",
    },
    "emi-calculator": {
      title: "EMI Calculator",
      description: "Calculate your loan EMIs and plan your repayments",
      icon: "🏠",
    },
    "debt-calculator": {
      title: "Debt Calculator",
      description: "Manage and plan your debt repayment strategy",
      icon: "💳",
    },
    "sip-calculator": {
      title: "SIP Calculator",
      description: "Calculate returns on your systematic investment plans",
      icon: "📈",
    },
    "tax-calculator": {
      title: "Tax Calculator",
      description: "Estimate your taxes and plan your investments efficiently",
      icon: "🧮",
    },
    "saved-news": {
      title: "Saved News",
      description: "View all your saved finance news articles",
      icon: "📰",
    },
    watchlist: {
      title: "Watchlist",
      description: "Monitor your favorite stocks and investments",
      icon: "👁️",
    },
    settings: {
      title: "Settings",
      description: "Customize your FinVise experience",
      icon: "⚙️",
    },
    help: {
      title: "Help & Support",
      description: "Get assistance with any questions or issues",
      icon: "🆘",
    },
    "investment-detail": {
      title: "Investment Details",
      description: "Detailed information about this investment category",
      icon: "📊",
    },
  }

  // Render current page
  const renderPage = () => {
    if (!isAuthenticated) {
      return <Auth onLogin={handleLogin} />
    }

    switch (currentPage) {
      case "dashboard":
        return <Dashboard onNavigate={handleNavigate} />
      case "investments":
        return <Investments onNavigate={handleNavigate} />
      case "finai":
        return <FinAI />
      case "learn":
        return <Learn onNavigate={handleNavigate} />
      case "profile":
        return <Profile userData={userData} onNavigate={handleNavigate} />
      case "investment-detail":
        return <InvestmentDetail investmentType={selectedInvestmentType} onBack={() => handleNavigate("investments")} />
      default:
        if (placeholders[currentPage]) {
          const config = placeholders[currentPage]
          return (
            <Placeholder
              title={config.title}
              description={config.description}
              icon={config.icon}
              onBack={() => handleNavigate("dashboard")}
            />
          )
        }
        return <Dashboard onNavigate={handleNavigate} />
    }
  }

  return (
    <div className="min-h-screen bg-[#0B0B0E]">
      {isAuthenticated && (
        <Header
          userName={userData?.name || "Srushti"}
          onNavigate={handleNavigate}
          currentTheme={theme}
          onThemeChange={handleThemeChange}
        />
      )}

      <main className={isAuthenticated ? "pt-0" : ""}>{renderPage()}</main>

      {isAuthenticated && <BottomNav currentPage={currentPage} onNavigate={handleNavigate} />}
    </div>
  )
}
