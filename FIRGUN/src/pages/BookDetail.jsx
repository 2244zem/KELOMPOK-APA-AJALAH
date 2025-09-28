import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { FaArrowLeft, FaArrowRight, FaBook, FaUser, FaCalendar, FaBuilding, FaTag } from "react-icons/fa"

const BookDetail = () => {
  const { key } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [nextBook, setNextBook] = useState(null)
  const [prevBook, setPrevBook] = useState(null)

  useEffect(() => {
    // Debug log
    console.log("Book key:", key);
    
    if (!key) {
      setError("No book key provided");
      setLoading(false);
      return;
    }
    
    // Handle key yang mungkin mengandung double slash
    const cleanKey = key.startsWith('/') ? key : `/${key}`;
    
    const fetchBook = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const response = await fetch(`https://openlibrary.org${cleanKey}.json`)
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const data = await response.json()
        console.log("Book data:", data);
        
        // Fetch author information
        let authors = [];
        if (data.authors && data.authors.length > 0) {
          const authorPromises = data.authors.map(author => 
            fetch(`https://openlibrary.org${author.author.key}.json`)
              .then(res => {
                if (!res.ok) return { name: "Unknown Author" };
                return res.json();
              })
              .catch(() => ({ name: "Unknown Author" }))
          );
          
          authors = await Promise.all(authorPromises);
        }
        
        setBook({
          ...data,
          authors: authors
        })
        
        // Fetch related books for next/prev navigation
        if (data.subjects && data.subjects.length > 0) {
          try {
            const subject = data.subjects[0].toLowerCase().replace(/\s+/g, '_');
            const relatedResponse = await fetch(`https://openlibrary.org/subjects/${subject}.json?limit=5`)
            
            if (relatedResponse.ok) {
              const relatedData = await relatedResponse.json();
              
              const currentIndex = relatedData.works.findIndex(work => work.key === cleanKey);
              
              if (currentIndex >= 0) {
                if (currentIndex > 0) {
                  setPrevBook(relatedData.works[currentIndex - 1]);
                }
                if (currentIndex < relatedData.works.length - 1) {
                  setNextBook(relatedData.works[currentIndex + 1]);
                }
              }
            }
          } catch (err) {
            console.log("Error fetching related books:", err);
          }
        }
      } catch (error) {
        console.error("Error fetching book:", error);
        setError(`Failed to fetch book: ${error.message}`);
      } finally {
        setLoading(false)
      }
    }

    fetchBook()
  }, [key])

  const goToNextBook = () => {
    if (nextBook) {
      navigate(`/book/${nextBook.key.substring(1)}`);
    }
  }

  const goToPrevBook = () => {
    if (prevBook) {
      navigate(`/book/${prevBook.key.substring(1)}`);
    }
  }

  if (loading) return (
    <div className="container mx-auto p-4 flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );
  
  if (error) return (
    <div className="container mx-auto p-4">
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <p>{error}</p>
        <button 
          onClick={() => navigate('/')}
          className="mt-2 bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
  
  if (!book) return (
    <div className="container mx-auto p-4">
      <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
        <p>Book not found</p>
        <button 
          onClick={() => navigate('/')}
          className="mt-2 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-1 px-3 rounded"
        >
          Back to Home
        </button>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto p-4"
    >
      <div className="mb-4">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <FaArrowLeft className="mr-2" /> Kembali ke Beranda
        </button>
      </div>
      
      <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{book.title || "No Title"}</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3">
          <img 
            src={book.covers ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg` : "https://via.placeholder.com/300x450"} 
            alt={book.title} 
            className="w-full rounded-lg shadow-lg"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://via.placeholder.com/300x450";
            }}
          />
        </div>
        <div className="md:w-2/3">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2 flex items-center text-gray-900 dark:text-white">
              <FaBook className="mr-2" /> Deskripsi
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {typeof book.description === 'string' 
                ? book.description 
                : book.description?.value || "No description available"}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Informasi Buku</h3>
              <div className="mb-2 flex items-center">
                <FaUser className="mr-2 text-gray-500" />
                <span className="font-medium text-gray-900 dark:text-white">Penulis:</span> 
                <span className="ml-2 text-gray-700 dark:text-gray-300">
                  {book.authors?.map(author => author.name).join(", ") || "Unknown"}
                </span>
              </div>
              <div className="mb-2 flex items-center">
                <FaBuilding className="mr-2 text-gray-500" />
                <span className="font-medium text-gray-900 dark:text-white">Penerbit:</span> 
                <span className="ml-2 text-gray-700 dark:text-gray-300">
                  {book.publishers?.[0] || "Unknown"}
                </span>
              </div>
              <div className="mb-2 flex items-center">
                <FaCalendar className="mr-2 text-gray-500" />
                <span className="font-medium text-gray-900 dark:text-white">Tanggal Terbit:</span> 
                <span className="ml-2 text-gray-700 dark:text-gray-300">
                  {book.first_publish_date || "Unknown"}
                </span>
              </div>
              <div className="mb-2 flex items-center">
                <span className="font-medium text-gray-900 dark:text-white">Jumlah Halaman:</span> 
                <span className="ml-2 text-gray-700 dark:text-gray-300">
                  {book.number_of_pages_median || "Unknown"}
                </span>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2 flex items-center text-gray-900 dark:text-white">
                <FaTag className="mr-2" /> Kategori
              </h3>
              <div className="flex flex-wrap gap-2">
                {book.subjects?.slice(0, 8).map((subject, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Artikel Terkait</h3>
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
              <p className="text-gray-700 dark:text-gray-300">
                Buku ini merupakan salah satu karya terbaik dalam genre {book.subjects?.[0] || "sastra"}. 
                Diterbitkan pertama kali pada tahun {book.first_publish_date || "tahun tidak diketahui"}, 
                buku ini telah menjadi rujukan penting bagi banyak pembaca dan peneliti. 
                Karya ini menawarkan wawasan mendalam tentang {book.subjects?.[1] || "topik yang dibahas"} 
                dan telah menerima berbagai penghargaan di bidangnya.
              </p>
            </div>
          </div>
          
          <div className="flex justify-between">
            <button 
              onClick={goToPrevBook}
              disabled={!prevBook}
              className={`flex items-center px-4 py-2 rounded-lg ${
                prevBook 
                  ? "bg-blue-500 hover:bg-blue-600 text-white" 
                  : "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-700"
              }`}
            >
              <FaArrowLeft className="mr-2" /> Buku Sebelumnya
            </button>
            
            <button 
              onClick={goToNextBook}
              disabled={!nextBook}
              className={`flex items-center px-4 py-2 rounded-lg ${
                nextBook 
                  ? "bg-blue-500 hover:bg-blue-600 text-white" 
                  : "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-700"
              }`}
            >
              Buku Berikutnya <FaArrowRight className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default BookDetail