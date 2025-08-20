"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { Play, Trophy, BookOpen, LogOut, Star } from "lucide-react"

export default function UserDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("summary")

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-red-50 to-gray-200">
      <header className="bg-white/90 backdrop-blur-sm border-b border-red-200 p-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-red-600">Student Portal</h1>
            <p className="text-gray-600">Welcome back, {user.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-red-600">
              <Star className="w-4 h-4" />
              <span className="font-semibold">{user.points} Points</span>
            </div>
            <Button
              onClick={onLogout}
              variant="outline"
              className="border-red-300 text-red-600 hover:bg-red-600 hover:text-white bg-white"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-red-100">
            <TabsTrigger
              value="summary"
              className="text-gray-700 data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Learning Summary
            </TabsTrigger>
            <TabsTrigger
              value="videos"
              className="text-gray-700 data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Videos
            </TabsTrigger>
            <TabsTrigger
              value="quizzes"
              className="text-gray-700 data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Quizzes
            </TabsTrigger>
            <TabsTrigger
              value="leaderboard"
              className="text-gray-700 data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Leaderboard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Learning Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-white border-red-200 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Points</p>
                      <p className="text-2xl font-bold text-red-600">{user.points}</p>
                    </div>
                    <Star className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-red-200 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Videos Watched</p>
                      <p className="text-2xl font-bold text-gray-800">{user.videosWatched}</p>
                    </div>
                    <Play className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-red-200 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Quizzes Taken</p>
                      <p className="text-2xl font-bold text-gray-800">{user.quizzesTaken}</p>
                    </div>
                    <BookOpen className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-red-200 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Rank</p>
                      <p className="text-2xl font-bold text-gray-800">#1</p>
                    </div>
                    <Trophy className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-4 bg-white border-red-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-gray-800">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-600">Completed "Introduction to React" video</span>
                    <span className="text-gray-400 ml-auto">2 hours ago</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-600">Earned 50 points from JavaScript Quiz</span>
                    <span className="text-gray-400 ml-auto">1 day ago</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-600">Watched "CSS Fundamentals" video</span>
                    <span className="text-gray-400 ml-auto">2 days ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="videos" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-white border-red-200 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Videos Watched</CardTitle>
                  <Play className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-800">{user.videosWatched}</div>
                  <p className="text-xs text-gray-500">Learning progress</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white border-red-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-gray-800">Available Videos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  No videos available yet. Check back later for new learning content.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quizzes" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-white border-red-200 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Quizzes Taken</CardTitle>
                  <BookOpen className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-800">{user.quizzesTaken}</div>
                  <p className="text-xs text-gray-500">Completed assessments</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white border-red-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-gray-800">Available Quizzes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  No quizzes available yet. Complete videos to unlock quiz challenges.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="bg-white border-red-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-gray-800 flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-red-500" />
                  Your Position
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      1
                    </div>
                    <div>
                      <span className="text-gray-800 font-semibold text-lg">{user.name}</span>
                      <p className="text-sm text-gray-600">You're in 1st place!</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-red-600">
                    <Star className="w-5 h-5" />
                    <span className="font-bold text-lg">{user.points} pts</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-red-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-gray-800">Top 10 Leaderboard</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { rank: 1, name: user.name, points: user.points, isCurrentUser: true },
                    { rank: 2, name: "Sarah Johnson", points: 1850, isCurrentUser: false },
                    { rank: 3, name: "Mike Chen", points: 1720, isCurrentUser: false },
                    { rank: 4, name: "Emma Davis", points: 1650, isCurrentUser: false },
                    { rank: 5, name: "Alex Rodriguez", points: 1580, isCurrentUser: false },
                    { rank: 6, name: "Lisa Wang", points: 1520, isCurrentUser: false },
                    { rank: 7, name: "David Brown", points: 1450, isCurrentUser: false },
                    { rank: 8, name: "Maria Garcia", points: 1380, isCurrentUser: false },
                    { rank: 9, name: "James Wilson", points: 1320, isCurrentUser: false },
                    { rank: 10, name: "Anna Taylor", points: 1250, isCurrentUser: false },
                  ].map((player) => (
                    <div
                      key={player.rank}
                      className={`flex items-center justify-between p-3 rounded-lg border ${
                        player.isCurrentUser ? "bg-red-50 border-red-200" : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                            player.rank === 1
                              ? "bg-yellow-500 text-white"
                              : player.rank === 2
                                ? "bg-gray-400 text-white"
                                : player.rank === 3
                                  ? "bg-orange-600 text-white"
                                  : player.isCurrentUser
                                    ? "bg-red-600 text-white"
                                    : "bg-gray-300 text-gray-700"
                          }`}
                        >
                          {player.rank}
                        </div>
                        <span className={`font-medium ${player.isCurrentUser ? "text-red-600" : "text-gray-800"}`}>
                          {player.name}
                          {player.isCurrentUser && <span className="text-sm text-red-500 ml-2">(You)</span>}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Star className="w-4 h-4" />
                        <span className="font-semibold">{player.points} pts</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
