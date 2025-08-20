"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { Upload, Users, FileText, LogOut, Plus } from "lucide-react"

export default function AdminDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-red-50 to-gray-200">
      <header className="bg-white/90 backdrop-blur-sm border-b border-red-200 p-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-red-600">Admin Dashboard</h1>
            <p className="text-gray-600">Welcome back, {user.name}</p>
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
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-red-100">
            <TabsTrigger
              value="overview"
              className="text-gray-700 data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Overview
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
              value="users"
              className="text-gray-700 data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Users
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white border-red-200 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Users</CardTitle>
                  <Users className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-800">0</div>
                  <p className="text-xs text-gray-500">Registered students</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-red-200 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Videos Uploaded</CardTitle>
                  <Upload className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-800">0</div>
                  <p className="text-xs text-gray-500">Learning videos</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-red-200 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Quizzes Created</CardTitle>
                  <FileText className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-800">0</div>
                  <p className="text-xs text-gray-500">Active quizzes</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="videos" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Video Management</h2>
              <Button className="bg-red-600 hover:bg-red-700">
                <Plus className="w-4 h-4 mr-2" />
                Upload Video
              </Button>
            </div>
            <Card className="bg-white border-red-200 shadow-sm">
              <CardContent className="p-6">
                <p className="text-gray-600 text-center">
                  No videos uploaded yet. Start by uploading your first learning video.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quizzes" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Quiz Management</h2>
              <Button className="bg-red-600 hover:bg-red-700">
                <Plus className="w-4 h-4 mr-2" />
                Create Quiz
              </Button>
            </div>
            <Card className="bg-white border-red-200 shadow-sm">
              <CardContent className="p-6">
                <p className="text-gray-600 text-center">
                  No quizzes created yet. Create your first quiz to test student knowledge.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">User Management & Leaderboard</h2>
            <Card className="bg-white border-red-200 shadow-sm">
              <CardContent className="p-6">
                <p className="text-gray-600 text-center">
                  No users registered yet. Users will appear here once they sign up.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
