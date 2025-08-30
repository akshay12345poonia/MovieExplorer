import React from 'react';

const CategoryTabs = ({ categories, selectedCategory, onCategoryChange, disabled }) => {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          disabled={disabled}
          className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 capitalize ${
            selectedCategory === category
              ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
              : disabled
              ? 'bg-gray-700/30 text-gray-500 cursor-not-allowed'
              : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white border border-gray-600 hover:border-gray-500'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryTabs