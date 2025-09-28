import { Link } from "react-router-dom"
import { motion } from "framer-motion"

const BookCard = ({ book }) => {
  // Pastikan key buku benar dan tidak ada double slash
  const getBookKey = () => {
    if (!book.key) return '';
    
    // Jika key sudah dimulai dengan /, hapus / pertama
    if (book.key.startsWith('/')) {
      return book.key.substring(1);
    }
    
    // Jika key tidak dimulai dengan /, tambahkan
    return book.key;
  }
  
  const bookKey = getBookKey();
  
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-shadow hover:shadow-lg cursor-pointer"
    >
      <Link to={`/book/${bookKey}`} className="block h-full">
        <div className="p-4 h-full flex flex-col">
          <div className="mb-4 flex-shrink-0">
            <img 
              src={book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : "https://via.placeholder.com/200x300"} 
              alt={book.title} 
              className="w-full h-64 object-cover rounded"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/200x300";
              }}
            />
          </div>
          <div className="flex-grow">
            <h3 className="text-lg font-semibold mb-2 line-clamp-2 text-gray-900 dark:text-white">{book.title || "No Title"}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">{book.author_name?.[0] || "Unknown Author"}</p>
            <div className="flex justify-between items-center mt-auto">
              <span className="text-sm text-gray-500 dark:text-gray-400">{book.first_publish_year || "Unknown Year"}</span>
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
                {book.subject?.[0] || "General"}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default BookCard