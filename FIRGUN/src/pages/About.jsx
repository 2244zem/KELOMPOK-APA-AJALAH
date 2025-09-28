// src/pages/About.jsx
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto p-4"
    >
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Tentang BookFinder</h1>
      <div className="prose max-w-none dark:prose-invert">
        <p className="mb-4 text-gray-700 dark:text-gray-300">
          BookFinder adalah aplikasi web yang memungkinkan Anda untuk menemukan dan menjelajahi berbagai buku dari berbagai genre.
        </p>
        <p className="mb-4 text-gray-700 dark:text-gray-300">
          Dibangun dengan menggunakan teknologi modern seperti React, Tailwind CSS, dan Framer Motion untuk memberikan pengalaman pengguna yang optimal.
        </p>
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-900 dark:text-white">Fitur</h2>
        <ul className="list-disc pl-6 mb-6 text-gray-700 dark:text-gray-300">
          <li>Pencarian buku yang komprehensif</li>
          <li>Detail informasi buku yang lengkap</li>
          <li>Antarmuka yang responsif dan menarik</li>
          <li>Animasi yang halus untuk pengalaman pengguna yang lebih baik</li>
          <li>Mode terang dan gelap untuk kenyamanan membaca</li>
        </ul>
        <div className="mt-8">
          <Link 
            to="/" 
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded inline-block"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
export default About