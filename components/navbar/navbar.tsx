export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Logo */}
          <div className="flex items-center">
            <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-lg">QuizMaster</div>
          </div>

          {/* Right Logo */}
          <div className="flex items-center">
            <div className="bg-black text-white px-4 py-2 rounded-lg font-bold text-lg">LMS</div>
          </div>
        </div>
      </div>
    </nav>
  )
}
