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

import Loading from '@/app/loading';
import Star from '@/components/star/star';
import AddToCart from '@/components/AddToCart/AddToCart';

// Brand type definition
interface Brand {
  _id: string;
  name: string;
  image: string;
  slug: string;
}

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [products, setProducts] = useState<ProductI[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ProductI[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showProducts, setShowProducts] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch brands
        const brandsResponse = await fetch('https://ecommerce.routemisr.com/api/v1/brands');
        const brandsData = await brandsResponse.json();
        setBrands(brandsData.data);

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

  // Function to filter products by brand
  const filterProductsByBrand = (brandName: string) => {
    setSelectedBrand(brandName);
    const filtered = products.filter(product => product.brand.name === brandName);
    setFilteredProducts(filtered);
    setShowProducts(true);
  };

  // Return to brands view
  const backToBrands = () => {
    setShowProducts(false);
    setSelectedBrand(null);
    setFilteredProducts([]);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><Loading /></div>;
  }

  return (
    <>
    <title>Shop Mart - Brands</title>
      <meta
        name="description"
        content="Discover top brands available at Shop Mart."
      />
    <div className="container mx-auto p-4">
       

      <h1 className="text-3xl font-bold text-center mb-8">Brands</h1>

      {!showProducts ? (
        
        <div className="mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {brands.map((brand) => (
              <div
                key={brand._id}
                className="cursor-pointer rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl"
                onClick={() => filterProductsByBrand(brand.name)}
              >
                <div className="aspect-square relative bg-white flex items-center justify-center p-4">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    className="object-contain p-4"
                  />
                </div>
                <div className="p-3 bg-white">
                  <h3 className="text-center font-medium text-sm">{brand.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
      
        <div>
        
          <div className="mb-6">
            <Button
              variant="outline"
              onClick={backToBrands}
              className="flex items-center gap-2 mb-4"
            >
              <ArrowLeftIcon size={16} />
              Back to All Brands
            </Button>
          </div>

        
          <h2 className="text-2xl font-bold mb-6 text-center">
            Products by: {selectedBrand}
          </h2>

         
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