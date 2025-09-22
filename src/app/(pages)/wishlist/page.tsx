'use client'
import Loading from '@/app/loading'
import { WishContext } from '@/components/Contextwish/Contextwish'
import { Button } from '@/components/ui/button'
import { fromatCurrency } from '@/Helpers/fromatPrice'
import { getUserToken } from '@/Helpers/getUserToken/getUserToken'
import { Loader2, ShoppingCartIcon } from 'lucide-react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'

export default function Wishlist() {
  let { wishData, isLoading, getWish, setWishData,hasToken } = useContext(WishContext);
  const [removeingId, setRemoveingId] = useState<string | null>(null);
  const [addingToCartId, setAddingToCartId] = useState<string | null>(null);
  const section=useSession();
      let router=useRouter()

  async function removeWishlistItem(productId: string) {
    
    const token=await getUserToken()
    setRemoveingId(productId);
    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist/' + productId, {
        method: "DELETE",
        headers: {
         token: token+''
        }
      });
      
      const data = await response.json();
      //console.log('Remove response:', data);
      
      if (data.status === 'success') {
        toast.success('Product removed from wishlist successfully');
        
     
        if (wishData) {
          const updatedProducts = wishData.data.filter(product => product.id !== productId);
          setWishData({
            ...wishData,
            data: updatedProducts,
            count: wishData.count - 1
          });
        }
      } else {
        toast.error('Failed to remove product');
      }
    } catch (error) {
      toast.error('Failed to remove product from wishlist');
     // console.error(error);
    } finally {
      setRemoveingId(null);
    }
  }

  async function addToCartFromWishlist(productId: string) {
       const token=await getUserToken()
    setAddingToCartId(productId);
    try {
      const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
        method: "POST",
        body: JSON.stringify({ productId }),
        headers: {
         token: token+'',
          "Content-Type": "application/json"
        }
      });

      const data = await response.json();
      if(data.status === 'success') {
        toast.success('Added to cart successfully');
      } else {
        toast.error('Failed to add to cart');
      }
    } catch (error) {
      toast.error('Failed to add to cart');
      //console.error(error);
    } finally {
      setAddingToCartId(null);
    }
  }

  if (isLoading) {
    return <Loading />;
  }
   if (!hasToken) {
    return <div className='min-h-[60vh] flex justify-center items-center flex-col'>
      <h2 className='text-2xl mb-3'>Please login to view your wishlist</h2>
      <Button onClick={() => router.push('/login')}>
        Login Now
      </Button>
    </div>;
  }


  const hasWishlistItems = wishData?.data && wishData.data.length > 0;

  return <>
    {hasWishlistItems ? (
      <div className='container mx-auto px-4 py-5'>
        <h1 className='text-3xl font-bold tracking-tight'>Wishlist</h1>
        <p className='text-muted-foreground mt-1'>{wishData?.count} items in your Wishlist</p>
        <div className='mt-6 space-y-4'>
          {wishData?.data.map((product) => (
            <div key={product._id} className='flex gap-4 rounded-xl border p-4 shadow-sm bg-card'>
              <img 
                src={product.imageCover} 
                alt={product.title} 
                className='w-24 h-24 rounded-lg object-cover md:w-28 md:h-28' 
              />
              <div className='flex-1 min-w-0'>
                <div className='flex items-center justify-between gap-2'>
                  <div className='min-w-0'>
                    <h3 className='font-semibold text-base md:text-lg line-clamp-2'>
                      {product.title}
                    </h3>
                    <p className='text-sm text-muted-foreground mt-1'>
                      {product.brand?.name} • {product.category?.name}
                    </p>
                    <p className='font-semibold mt-2'>
                      {fromatCurrency(product.price)}
                    </p>
                  </div>
                </div>
                <div className='mt-3 flex items-center gap-3'>
                 
                  
                  <button 
                    disabled={removeingId === product.id} 
                    onClick={() => removeWishlistItem(product.id)} 
                    className='text-destructive hover:underline text-sm cursor-pointer flex gap-1 items-center'
                  >
                    {removeingId === product.id && <Loader2 className='animate-spin' size={16} />} 
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ) : (
      <div className='min-h-[60vh] flex justify-center items-center flex-col'>
        <h2 className='text-2xl mb-3'>Your Wishlist is Empty</h2>
        <Link href={'/products'}>
          <Button>Browse Products</Button>
        </Link>
      </div>
    )}
  </>;
}