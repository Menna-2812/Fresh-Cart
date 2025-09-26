"use client"
import React, { useState } from "react"
import { Product } from "@/types/product.type"
import HomeCard from "../HomeCard/HomeCard"

const ProductsClient = ({ products }: { products: Product[], showTitle?: boolean }) => {
  const [search, setSearch] = useState("")

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="px-5 md:px-0 my-10 w-full mx-auto">
      <div className="mb-6 flex justify-center">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Products grid */}
      <div className="flex flex-wrap">
        {filtered.length > 0 ? (
          filtered.map((product: Product, idx: number) => (
            <HomeCard key={idx} product={product} />
          ))
        ) : (
          <p className="text-center text-gray-500 w-full">No products found</p>
        )}
      </div>
    </section>
  )
}

export default ProductsClient
