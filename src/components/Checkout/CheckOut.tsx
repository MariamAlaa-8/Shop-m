import React, { useReducer, useRef } from 'react'
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getUserToken } from '@/Helpers/getUserToken/getUserToken'


export default function CheckOut({ cartId }: { cartId: string }) {
    let detailsInput = useRef<HTMLInputElement | null>(null);
    let cityIinput = useRef<HTMLInputElement | null>(null);
    let phoneInput = useRef<HTMLInputElement | null>(null);



    async function checkoutSession() {
        const token=await getUserToken()

        const shippingAddress = {
            details: detailsInput.current?.value,
            city: cityIinput.current?.value,
            phone: phoneInput.current?.value
        }


        const response = await fetch(`
    https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`, {
            method: "POST",
            body: JSON.stringify({ shippingAddress }),
            headers: {

              token: token+'',
                "Content-Type": "application/json"
            }
        });
        const data = await response.json();
       // console.log(data);
        if (data.status= 'success') {
            location.href=data.session.url
            
        }



    }
    
    async function createCashOrder() {
        const token=await getUserToken()

        const shippingAddress = {
            details: detailsInput.current?.value,
            city: cityIinput.current?.value,
            phone: phoneInput.current?.value
        }


        const response = await fetch("https://ecommerce.routemisr.com/api/v1/orders/"+cartId, {
            method: "POST",
            body: JSON.stringify({ shippingAddress }),
            headers: {

                token: token+'',
                "Content-Type": "application/json"
            }
        });
        const data = await response.json();
        //console.log(data);
         if (data.status= 'success') {
                 window.location.href = '/allorders';
            
         }



    }
    
    return <>

        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button className='w-full'>Proceed to checkout</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Add Shipping Address</DialogTitle>
                        <DialogDescription>
                            please add Shipping Address
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="city">City</Label>
                            <Input ref={cityIinput} id="city" />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="details">Details</Label>
                            <Input ref={detailsInput} id="details" />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="phone">Phone</Label>
                            <Input ref={phoneInput} id="phone" />
                        </div>

                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={createCashOrder}  className=' cursor-pointer' type="submit">Cash</Button>
                        <Button onClick={checkoutSession} className=' cursor-pointer' type="submit">Visa</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    </>
}
