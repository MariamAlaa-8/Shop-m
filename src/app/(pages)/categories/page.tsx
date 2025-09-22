'use client';

import { ProductI } from '@/interfaces/product';
import React, { useState, useEffect } from 'react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon, ArrowLeftIcon } from 'lucide-react';
import Link from 'next/link';
import Star from '@/components/star/star';
import Loading from '@/app/loading';
import AddToCart from '@/components/AddToCart/AddToCart';
import Head from 'next/head';








// Category type definition
interface Category {
  _id: string;
  name: string;
  image: string;
}



export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<ProductI[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ProductI[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showProducts, setShowProducts] = useState(false);

  useEffect(() => {
    // Fetch data on component load
    const fetchData = async () => {
      try {
        // Fetch categories
        const categoriesResponse = await fetch('https://ecommerce.routemisr.com/api/v1/categories');
        const categoriesData = await categoriesResponse.json();
        setCategories(categoriesData.data);

        // Fetch products
        const productsResponse = await fetch('https://ecommerce.routemisr.com/api/v1/products');
        const productsData = await productsResponse.json();
        setProducts(productsData.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Function to filter products by category
  const filterProductsByCategory = (categoryName: string) => {
    setSelectedCategory(categoryName);
    const filtered = products.filter(product => product.category.name === categoryName);
    setFilteredProducts(filtered);
    setShowProducts(true); // Show products after clicking on a category
  };

  // Return to categories view
  const backToCategories = () => {
    setShowProducts(false);
    setSelectedCategory(null);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><Loading/></div>;
  }

  return (
    <>
  
    <title>Shop Mart - Categories</title>
      <meta
        name="description"
        content="Explore our product categories to find what you need."/>
       
    
      

      

    
    <div className="container mx-auto p-4">
      {/* Page title */}
      <h1 className="text-3xl font-bold text-center mb-8">Categories</h1>
      
      {/* Show only categories initially */}
      {!showProducts ? (
        <div className="mb-8">
         
          
          {/* Categories grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <div 
                key={cat._id}
                className="cursor-pointer rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl"
                onClick={() => filterProductsByCategory(cat.name)}
              >
                <div className="aspect-square relative">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3 bg-white">
                  <h3 className="text-center font-medium text-sm">{cat.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Show products when a category is selected */
        <div>
          {/* Back to categories button */}
          <div className="mb-6">
            <Button
              variant="outline"
              onClick={backToCategories}
              className="flex items-center gap-2"
            >
              <ArrowLeftIcon size={16} />
              Back to Categories
            </Button>
          </div>

          {/* Selected category title */}
          <h2 className="text-2xl font-bold mb-6 text-center">
            Products in: {selectedCategory}
          </h2>

          {/* Filtered products display */}
          <div className="flex flex-wrap">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div key={product.id} className="p-1 w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
                   <Card className=' hover:border-black '>
            <Link href={'/products/' + product._id}>
              <Image src={product.imageCover} className='w-full mb-2 h-50 object-cover' alt={product.category.name} width={300} height={300} />
              <CardHeader>
                <CardTitle>{product.title.split(' ', 2)}</CardTitle>
                <CardDescription>{product.category.name}</CardDescription>
                <CardAction>{product.brand.name}</CardAction>
              </CardHeader>
              <CardContent>
                <div className='flex  justify-between'>
                  <div className=' flex'>
                   <Star/>
                     <Star/>
                      <Star/>
                       <Star/>
                  </div>

                  <p>{product.ratingsAverage}/5</p>
                </div>
                <p className='pt-2'>Price:<span className="text-green-600 font-bold text-xl">
                  {product.price} EGP
                </span></p>
              </CardContent>
            </Link>
            <div className='p-3'><AddToCart productId={product.id}/></div>
           

          </Card>
                </div>
              ))
            ) : (
              <div className="w-full text-center py-8">
                <p>No products found in this category.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
      </>
  );
 
}