import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import Navbar from "../components/navbar/navbar"

export const metadata = {
  title: "QuizMaster LMS",
  description: "Learning Management System with Video Learning and Quizzes",
  generator: "v0.app",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <style>{`

        `}</style>
      </head>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
