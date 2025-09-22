'use client'
import Loading from '@/app/loading'
import CheckOut from '@/components/Checkout/CheckOut'
import { CartContext } from '@/components/Context/CartContext'
import { Button } from '@/components/ui/button'
import { fromatCurrency } from '@/Helpers/fromatPrice'
import { getUserToken } from '@/Helpers/getUserToken/getUserToken'
import { CartResponse } from '@/interfaces'
import { Loader2, Loader2Icon, Trash2 } from 'lucide-react'
import Link from 'next/link'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'



export default function Cart() {
  let { cartData, isLoading, getCart, setCartData } = useContext(CartContext);
  const [removeingId, setRemoveingId] = useState<string | null>(null);
  const [updateId, setUpdateId] = useState<string | null>(null);
  const [isClearing, seIsClearing] = useState<boolean>(false);

  if (typeof cartData?.data.products[0]?.product == 'string' || cartData == null) {
    getCart();

  }


  async function removeCartItem(productId: string) {
     const token=await getUserToken()
    setRemoveingId(productId);
      

    const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart/' + productId, {
      method: "DELETE",
      headers: {
        token: token+''
      }
    })
    const data: CartResponse = await response.json();
    //console.log(data)
    if (data.status == 'success') {

      toast.success('product Removed Successfully');
      setCartData(data)
    }
    setRemoveingId(null)
  }
  async function clearCart() {
     const token=await getUserToken()
    seIsClearing(true)

    const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart/', {
      method: "DELETE",
      headers: {
        token: token+''
      }
    })
    const data: CartResponse = await response.json();
   // console.log(data)
    if (data.message == 'success') {
      setCartData(null)
    }
    seIsClearing(false)
  }


  async function updateCartItemCount(productId: string, count: number) {
    const token=await getUserToken()
    if (count == 0) {
      removeCartItem(productId)

    } else {
      setUpdateId(productId);

      const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart/' + productId, {
        method: "PUT",
        body: JSON.stringify({ count }),
        headers: {

          token:  token+'',
          "Content-Type": "application/json"
        }
      })
      const data: CartResponse = await response.json();
     // console.log(data)
      if (data.status == 'success') {

        toast.success('product Quantity Updated Successfully');
        setCartData(data)
      }
      setUpdateId(null)
    }
  }





  return <>
    {isLoading || typeof cartData?.data.products[0]?.product == 'string' ? <Loading /> : cartData?.numOfCartItems! > 0 ?
      <div className=' container mx-auto px-4 py-5'>
        <h1 className='text-3xl font-bold tracking-tight'>Shopping Cart</h1>
        <p className='text-muted-foreground mt-1'>{cartData?.numOfCartItems}  items in your Cart</p>
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start mt-6'>
          <div className='lg:col-span-2 space-y-4'>
            {cartData?.data.products.map((item) =>
              <div key={item._id} className=' flex gap-4 rounded-xl border p-4 shadow-sm bg-card'>
                <img src={item.product.imageCover} alt={item.product.title} className='w-24 h-24 rounded-lg  object-cover md:w-28 md:h-28' />
                <div className='flex-1 min-w-0'>
                  <div className='flex items-center justify-between gap-2'>
                    <div className='min-w-0'>
                      <h3 className='font-semibold text-base md:text-lg line-clamp-2'>
                        {item.product.title}
                      </h3>
                      <p className='text-sm text-muted-foreground mt-1'>
                        {item.product.brand.name}.{item.product.category.name}
                      </p>

                    </div>
                    <div className='text-right shrink-0 '>
                      <div className='font-semibold'>
                        {fromatCurrency(item.price)}


                      </div>


                    </div>

                  </div>
                  <div className='mt-3 flex  items-center justify-between'>
                    <div className='flex items-center gap-2'>

                      <button aria-label="decrease" disabled={item.count == 1} onClick={() => updateCartItemCount(item.product._id, item.count - 1)} className='size-8 rounded-lg border hover:bg-accent cursor-pointer'>
                        -
                      </button>
                      <span className='w-6 text-center font-medium'>
                        {updateId === item.product._id ? <Loader2 className=' animate-spin ' /> : item.count}
                      </span>
                      <button aria-label="increase" onClick={() => updateCartItemCount(item.product._id, item.count + 1)} className='size-8 rounded-lg border hover:bg-accent cursor-pointer'>
                        +
                      </button>
                      <button disabled={removeingId == item.product.id} onClick={() => removeCartItem(item.product.id)} aria-label="decrease" className='text-destructive hover:underline text-sm cursor-pointer flex gap-1 items-center'>
                        {removeingId == item.product.id && <Loader2 className=' animate-spin ' />} Remove
                      </button>

                    </div>

                  </div>

                </div>

              </div>)}


          </div>
          <div className="lg:col-span-1 sticky top-18">
            <div className="rounded-xl border p-5 shadow-sm">
              <h2 className="text-lg font-semibold">Order Summary</h2>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Subtotal ({cartData?.numOfCartItems} items)
                  </span>
                  <span className="font-semibold">{fromatCurrency(cartData?.data.totalCartPrice!)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Shipping</span>
                  <span className="text-emerald-600 font-medium">Free</span>
                </div>
              </div>

              <div className="my-4 border-t"></div>

              <div className="flex items-center justify-between">
                <span className="text-base font-semibold">Total</span>
                <span className="text-base font-bold">{fromatCurrency(cartData?.data.totalCartPrice!)}</span>
              </div>

              <CheckOut cartId={cartData?.cartId!} />
              <button className="w-full mt-3 h-11 rounded-xl border hover:bg-accent">
                <Link href={'/products'} className=''>
                  Continue Shopping
                </Link>
                
              </button>
            </div>
          </div>
          <Button onClick={clearCart} variant={'outline'} className='text-destructive hover:text-destructive mt-2 ms-auto flex cursor-pointer'>{isClearing ? <Loader2 className=' animate-spin ' /> : <Trash2 />}Clear Cart</Button>
        </div>

      </div> : <div className='min-h-[60vh] flex justify-center items-center flex-col'>
        <h2 className='text-2xl mb-3'>Your Cart is Empty</h2>
        <Link href={'/products'} className=''>  <Button >
          Add ones
        </Button></Link>

      </div>
    }

  </>
}
