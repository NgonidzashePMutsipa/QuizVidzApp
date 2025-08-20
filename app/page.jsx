"use client"

import { useState } from "react"
import WelcomePage from "../components/landing/welcome-page"
import LoginForm from "../components/auth/login-form"
import RegisterForm from "../components/auth/register-form"
import AdminDashboard from "../components/admin/admin-dashboard"
import UserDashboard from "../components/user/user-dashboard"

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState("welcome")
  const [user, setUser] = useState(null)
  const [userType, setUserType] = useState(null)

  const handleLogin = (userData, type) => {
    setUser(userData)
    setUserType(type)
    setCurrentPage("dashboard")
  }

  const handleRegister = (userData) => {
    setUser(userData)
    setUserType("user") // New registrations are regular users
    setCurrentPage("dashboard")
  }

  const handleLogout = () => {
    setUser(null)
    setUserType(null)
    setCurrentPage("welcome")
  }

  const navigateToLogin = () => {
    setCurrentPage("login")
  }

  const navigateToRegister = () => {
    setCurrentPage("register")
  }

  const navigateToWelcome = () => {
    setCurrentPage("welcome")
  }

  if (currentPage === "welcome") {
    return <WelcomePage onNavigateToLogin={navigateToLogin} />
  }

  if (currentPage === "login") {
    return <LoginForm onLogin={handleLogin} onBack={navigateToWelcome} onSwitchToRegister={navigateToRegister} />
  }

  if (currentPage === "register") {
    return <RegisterForm onRegister={handleRegister} onBack={navigateToWelcome} onSwitchToLogin={navigateToLogin} />
  }

  return (
    <div className="min-h-screen bg-background">
      {userType === "admin" ? (
        <AdminDashboard user={user} onLogout={handleLogout} />
      ) : (
        <UserDashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  )
}
