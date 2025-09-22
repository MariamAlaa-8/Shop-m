import { ProductI } from '@/interfaces/product';
import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon, StarHalfIcon, StarIcon } from 'lucide-react';
import Link from 'next/link';
import Star from '@/components/star/star';
import AddToCart from '@/components/AddToCart/AddToCart';
export const metadata = {
  title: "Shop Mart - Products",
  description: "Browse our wide selection of products at Shop Mart.",
};



export default async function Products() {

  const response = await fetch('https://ecommerce.routemisr.com/api/v1/products');
  const { data: products }: { data: ProductI[] } = await response.json()
  //console.log(products)


  return <>
 

    <div className=' flex flex-wrap'>
      {products.map((product) =>
        <div key={product.id} className='p-1 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 '>
          <Card className=' hover:border-black '>
            <Link href={'/products/' + product._id}>
              <Image src={product.imageCover} className='w-full mb-2 h-50 object-cover' alt={product.category.name} width={300} height={300}  />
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
        </div>)}

    </div>

  </>
}
  