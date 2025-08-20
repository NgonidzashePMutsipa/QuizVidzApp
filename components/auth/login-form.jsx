"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { ArrowLeft } from "lucide-react"

export default function LoginForm({ onLogin, onBack, onSwitchToRegister }) {
  const [credentials, setCredentials] = useState({ username: "", password: "" })
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    if (credentials.username === "admin" && credentials.password === "admin123") {
      // Admin login
      setTimeout(() => {
        onLogin({ id: 1, username: "admin", name: "Administrator" }, "admin")
        setIsLoading(false)
      }, 1000)
    } else if (credentials.username && credentials.password) {
      // Regular user login
      setTimeout(() => {
        onLogin(
          {
            id: 2,
            username: credentials.username,
            name: credentials.username,
            points: 0,
            videosWatched: 0,
            quizzesTaken: 0,
          },
          "user",
        )
        setIsLoading(false)
      }, 1000)
    } else {
      alert("Please enter valid credentials")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-red-50 to-gray-200 p-4">
      <Card className="w-full max-w-md border-red-300 bg-white/90 backdrop-blur-sm shadow-lg">
        <CardHeader className="text-center">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-red-600 hover:text-red-700 hover:bg-red-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          <CardTitle className="text-3xl font-bold text-red-600">QuizMaster LMS</CardTitle>
          <CardDescription className="text-gray-600">Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="text"
                placeholder="Username"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="bg-red-50 border-red-200 text-gray-800 placeholder:text-gray-500 focus:border-red-400"
                required
              />
            </div>
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="bg-red-50 border-red-200 text-gray-800 placeholder:text-gray-500 focus:border-red-400"
                required
              />
            </div>
            <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white" disabled={isLoading}>
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          <p className="text-xs text-gray-500 text-center mt-4">Demo admin: admin / admin123</p>
          <p className="text-xs text-gray-500 text-center">Demo user: user / user123</p>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <button
                onClick={onSwitchToRegister}
                className="text-red-600 hover:text-red-700 font-medium hover:underline"
              >
                Register
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
