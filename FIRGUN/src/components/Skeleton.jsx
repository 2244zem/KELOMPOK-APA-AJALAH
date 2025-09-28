import React from 'react'
const Skeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-4">
        <div className="bg-gray-300 dark:bg-gray-600 h-48 rounded mb-4"></div>
        <div className="bg-gray-300 dark:bg-gray-600 h-4 rounded w-3/4 mb-2"></div>
        <div className="bg-gray-300 dark:bg-gray-600 h-4 rounded w-1/2 mb-2"></div>
        <div className="bg-gray-300 dark:bg-gray-600 h-4 rounded w-1/4"></div>
      </div>
    </div>
  )
}
export default Skeleton