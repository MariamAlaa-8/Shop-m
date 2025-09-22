'use client'
import { getUserToken } from "@/Helpers/getUserToken/getUserToken";
import { CartResponse } from "@/interfaces";
import { useSession } from "next-auth/react";
import { createContext, ReactNode, useEffect, useState } from "react";


export const CartContext = createContext<{
    cartData: CartResponse | null,
    setCartData: (value: CartResponse | null) => void,
    isLoading: boolean,
    setisLoading: (value: boolean) => void,
    getCart: () => void,




}>({
    cartData: null,
    setCartData: () => { },
    isLoading: false,
    setisLoading: () => { },
    getCart() { },



});

export default function CartContextProvider({ children }: { children: ReactNode }) {
    const [cartData, setCartData] = useState<CartResponse | null>(null);
    const [isLoading, setisLoading] = useState<boolean>(true);
    const [userId, setUserId] = useState<string>('');

    async function getCart() {
         const token = await getUserToken();
    if (!token) {
        setisLoading(false);
        return;
    }
    


        if (section.status == 'authenticated') {
            const response = await fetch('http://localhost:3000/api/get-cart');
            const data: CartResponse = await response.json();

            setCartData(data);
            if (cartData?.data.cartOwner) {
                localStorage.setItem('userId', cartData?.data.cartOwner)

            }



            setisLoading(false)
            //console.log(data)
        }
    }
    const section = useSession()
    useEffect(() => {

        getCart()



    }, [section.status])
    return (
        <CartContext.Provider value={{ cartData, setCartData, isLoading, setisLoading, getCart }}>
            {children}
        </CartContext.Provider>
    )
}