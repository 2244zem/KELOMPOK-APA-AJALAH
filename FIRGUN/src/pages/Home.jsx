import { useState } from "react"
import { motion } from "framer-motion"
import useFetchBooks from "../hook/useFetchBooks"
import BookCard from "../components/BookCard"
import Pagination from "../components/Pagination"
import Skeleton from "../components/Skeleton"

function Home() {
  const [searchTerm, setSearchTerm] = useState("react") // Default search term
  const [currentPage, setCurrentPage] = useState(1)
  const { books, loading, error, numFound } = useFetchBooks(searchTerm, currentPage)
  
  const skeletonArray = Array(6).fill(null)

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    setCurrentPage(1) // Reset to first page when searching 
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto p-4"
    >
      <h1 className="text-3xl font-bold mb-6">Daftar Buku</h1>
      
      <div className="mb-6">
        <input
          type="text"
          placeholder="Cari buku berdasarkan judul..."
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>
      
      {error && <div className="text-red-500 mb-4">Error: {error}</div>}
      
      {searchTerm && (
        <p className="mb-4 text-gray-600 dark:text-gray-400">
          Ditemukan {numFound} buku dengan judul "{searchTerm}"
        </p>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          skeletonArray.map((_, index) => <Skeleton key={index} />)
        ) : books.length > 0 ? (
          books.map(book => (
            <BookCard key={book.key} book={book} />
          ))
        ) : (
          <div className="col-span-3 text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">Tidak ada buku yang ditemukan. Coba kata kunci lain.</p>
          </div>
        )}
      </div>
      
      {books.length > 0 && (
        <Pagination 
          currentPage={currentPage} 
          totalPages={Math.min(Math.ceil(numFound / 20), 10)} // Batasi maksimal 10 halaman
          onPageChange={setCurrentPage} 
        />
      )}
    </motion.div>
  )
}

export default Home