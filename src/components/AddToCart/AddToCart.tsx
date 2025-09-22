'use client';
import React, { useContext, useState, useEffect } from 'react'
import { CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import { HeartIcon, Loader2, ShoppingCartIcon } from 'lucide-react'
import { CartContext } from '../Context/CartContext';
import { WishContext } from '../Contextwish/Contextwish';
import toast from 'react-hot-toast';
import { addToCartAction } from '@/app/(pages)/products/_action/addToCart.action';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { getUserToken } from '@/Helpers/getUserToken/getUserToken';

export default function AddToCart({productId}:{productId:string}) {
    const [isLoading, setIsLoading] = useState(false);
    const [isWishlistLoading, setIsWishlistLoading] = useState(false);
    const [isInWishlist, setIsInWishlist] = useState(false); 
    const {getCart, setCartData} = useContext(CartContext);
    const { getWish, wishData } = useContext(WishContext);
    const section=useSession();
    let router=useRouter()

  
    useEffect(() => {
        if (wishData?.data) {
            const isProductInWishlist = wishData.data.some(product => product.id === productId);
            setIsInWishlist(isProductInWishlist);
        }
    }, [wishData, productId]);


    async function addProductToCart() {
        if (section.status=='authenticated') {
             setIsLoading(true);
       
           const data=await addToCartAction(productId)
            setCartData(data);
           data.status === 'success'&&toast.success(data.message);
        
            setIsLoading(false);
            
        }else{
            router.push('/login')
        }
       
        
    }

    async function toggleWishlist() {
         if (section.status=='authenticated') {
        if (isInWishlist) {
           
            await removeFromWishlist();
        } else {
          
            await addToWishlist();
        }} else{
            router.push('/login')
        }
    }

    async function addToWishlist() {
         if (section.status=='authenticated') {
        setIsWishlistLoading(true);
        try {
            const token=await getUserToken()
              if (!token) {
                toast.error('Please login again');
                setIsWishlistLoading(false);
                return;
            }

            const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
                method: "POST",
                body: JSON.stringify({ productId }),
                headers: {
                    token: token+'',
                    "Content-Type": "application/json"
                }
            });

            const data = await response.json();
            //console.log('Add to wishlist response:', data);
            
            if(data.status === 'success') {
                toast.success('Added to wishlist successfully');
                await getWish(); 
                setIsInWishlist(true); 
            } else {
                toast.error('Failed to add to wishlist: ' + data.message);
            }
        } catch (error) {
            toast.error('Failed to add to wishlist');
           // console.error(error);
        } finally {
            setIsWishlistLoading(false);
        }}else{
            router.push('/login')
        }
    }

    async function removeFromWishlist() {
         if (section.status=='authenticated') {
        setIsWishlistLoading(true);
        try {
            const token=await getUserToken()
            const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist/' + productId, {
                method: "DELETE",
                headers: {
                    token: token+'',
                }
            });
            
            const data = await response.json();
           // console.log('Remove from wishlist response:', data);
            
            if(data.status === 'success') {
                toast.success('Removed from wishlist successfully');
                await getWish(); 
                setIsInWishlist(false);
            } else {
                toast.error('Failed to remove from wishlist');
            }
        } catch (error) {
            toast.error('Failed to remove from wishlist');
           // console.error(error);
        } finally {
            setIsWishlistLoading(false);
        }}else{
            router.push('/login')
        }
    }

    return (
        <CardFooter className='gap-1'>
            <Button disabled={isLoading} onClick={addProductToCart} className='grow cursor-pointer'> 
                {isLoading ? <Loader2 className='animate-spin'/> : <ShoppingCartIcon />}
                Add To cart
            </Button>
            <Button 
                variant="outline" 
                size="icon" 
                disabled={isWishlistLoading} 
                onClick={toggleWishlist} 
                className={`cursor-pointer ${isInWishlist ? 'bg-red-500 text-white hover:bg-red-600' : ''}`}
            >
                {isWishlistLoading ? (
                    <Loader2 className='animate-spin' />
                ) : (
                    <HeartIcon className={isInWishlist ? 'fill-current' : ''} />
                )}
            </Button>
        </CardFooter>
    );
}