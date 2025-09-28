import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Home from "./pages/Home"
import BookDetail from "./pages/BookDetail"
import About from "./pages/About"
import { motion } from "framer-motion"

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex-grow"
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book/:key" element={<BookDetail />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </motion.main>
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-6 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p>BookFinder &copy; {new Date().getFullYear()} - Created with React, Tailwind CSS and Framer Motion</p>
        </div>
      </footer>
    </div>
  )
}

export default App