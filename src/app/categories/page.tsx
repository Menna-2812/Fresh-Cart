
"use client"
import React, { useState, useEffect } from "react"
import getAllCategories from "@/apis/allCategories"
import getSubcategoriesOnCategory from "@/apis/allSubCategoryOnCategory"
import { Category } from "@/types/category.type"
import { SubCategory } from "@/types/subCategory.type"
import CategoryCard from "../_Components/CategoryCard/CategoryCard"

export const metadata = {
  title: "Categories",
};

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState<
    (Category & { subcategories: SubCategory[] }) | null>(null)
  const [loading, setLoading] = useState(false) 


  useEffect(() => {
    const fetchData = async () => {
      const allCategories: Category[] = await getAllCategories()
      setCategories(allCategories)
    }
    fetchData()
  }, [])

  const handleCategoryClick = async (category: Category) => {
    setLoading(true) 
    const subcategories: SubCategory[] = await getSubcategoriesOnCategory(category._id)
    setSelectedCategory({ ...category, subcategories })
    setLoading(false) 
  }

  return (
    <section className="px-5 md:px-0 my-10 w-full md:w-[90%] mx-auto">
      <h2 className="text-center text-4xl mb-5 text-green-600 font-semibold">
        Featured Categories
      </h2>

      <div className="flex flex-wrap mb-16">
        {categories.map((category, idx) => (
          <CategoryCard
            key={idx}
            category={category}
            onClick={() => handleCategoryClick(category)}
          />
        ))}
      </div>

      {loading ? ( 
        <div className="flex justify-center items-center py-10">
          <p className="text-green-600 text-xl font-semibold animate-pulse">
            Loading subcategories...
          </p>
        </div>
      ) : (
        selectedCategory && (
          <div className="mb-14">
            <h3 className="text-center text-2xl font-semibold mb-8 text-green-600">
              {selectedCategory.name} subcategories
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {selectedCategory.subcategories.length > 0 ? (
                selectedCategory.subcategories.map((sub) => (
                  <div
                    key={sub._id}
                    className="border rounded-lg bg-white shadow-sm p-6 flex items-center justify-center text-lg font-bold text-gray-800 hover:shadow-[1px_1px_10px_#4fa74f] transition">
                    {sub.name}
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 col-span-full">
                  No subcategories found for this category.
                </p>
              )}
            </div>
          </div>
        )
      )}
    </section>
  )
}

export default Categories
