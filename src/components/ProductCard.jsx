import React from 'react'

const ProductCard = ({ product }) => {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-80 h-40 object-cover mb-2" />
      <h2 className="text-lg font-medium">{product.name}</h2>
      <p className="text-gray-700">${product.price}</p>
      <button className="bg-pink-500 text-white px-4 py-2 mt-2 rounded">Add to Cart</button>
    </div>
  )
}

export default ProductCard