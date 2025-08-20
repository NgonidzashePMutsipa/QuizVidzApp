"use client"

import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Play, Trophy, BookOpen } from "lucide-react"

export default function WelcomePage({ onNavigateToLogin }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-red-50 to-gray-200">
      {/* Header */}
      <header className="p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-600">QuizMaster LMS</h1>
          <Button onClick={onNavigateToLogin} className="bg-red-600 hover:bg-red-700 text-white">
            Login
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-6 py-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-black mb-4">
            Welcome to <span className="text-red-600">QuizMaster</span>
          </h2>
          <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            Watch educational videos, take interactive quizzes, and compete on leaderboards while earning points.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <Card className="bg-white border-red-200 shadow-sm">
            <CardHeader className="text-center pb-2">
              <Play className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <CardTitle className="text-black text-sm">Watch & Learn</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <CardDescription className="text-gray-600 text-center text-xs">
                Educational videos with point rewards
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white border-red-200 shadow-sm">
            <CardHeader className="text-center pb-2">
              <BookOpen className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <CardTitle className="text-black text-sm">Take Quizzes</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <CardDescription className="text-gray-600 text-center text-xs">
                Interactive quizzes and progress tracking
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white border-red-200 shadow-sm">
            <CardHeader className="text-center pb-2">
              <Trophy className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <CardTitle className="text-black text-sm">Leaderboard</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <CardDescription className="text-gray-600 text-center text-xs">
                Compete and climb the rankings
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="bg-white border-red-200 shadow-sm max-w-lg mx-auto">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-black">Ready to Start?</CardTitle>
              <CardDescription className="text-gray-600 text-sm">
                Join students using QuizMaster for better learning
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button onClick={onNavigateToLogin} className="bg-red-600 hover:bg-red-700 text-white">
                Login to Continue
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
