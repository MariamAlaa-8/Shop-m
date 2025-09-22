'use client'
import { getUserToken } from "@/Helpers/getUserToken/getUserToken";
import { createContext, ReactNode, useEffect, useState } from "react";



export interface WishlistProduct {
  _id: string;
  id: string;
  title: string;
  imageCover: string;
  brand: {
    name: string;
  };
  category: {
    name: string;
  };
  price: number;
 
}

export interface WishlistResponse {
  status: string;
  count: number;
  data: WishlistProduct[]; 
}

export const WishContext = createContext<{
  wishData: WishlistResponse | null,
  setWishData: (value: WishlistResponse | null) => void,
  isLoading: boolean,
  setisLoading: (value: boolean) => void,
  getWish: () => void,
  hasToken: boolean, // أضيفي
}>({
  wishData: null,
  setWishData: () => {},
  isLoading: false,
  setisLoading: () => {},
  getWish() {},
  hasToken: true, // قيمة افتراضية
});



// ... الـ interfaces نفسها

export default function WishContextProvider({children}: {children: ReactNode}) {
  const [wishData, setWishData] = useState<WishlistResponse|null>(null);
  const [isLoading, setisLoading] = useState<boolean>(true);
  const [hasToken, setHasToken] = useState<boolean>(true); // حالة جديدة

  async function getWish() {
    try {
      const token = await getUserToken();
      
      // لو مفيش توكن، وقفي التنفيذ
      if (!token) {
        setHasToken(false);
        setWishData(null);
        setisLoading(false);
        return;
      }
      
      setHasToken(true);
      setisLoading(true);
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
        method: "GET",
        headers: {
          token: token
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch wishlist');
      }
      
      const data: WishlistResponse = await response.json();
      setWishData(data);
    } catch (error) {
      setWishData(null);
    } finally {
      setisLoading(false);
    }
  }

  useEffect(() => {
    getWish();
  }, []);

  return (
    <WishContext.Provider value={{
      wishData, 
      setWishData, 
      isLoading, 
      setisLoading, 
      getWish,
      hasToken // أضيفي الـ state الجديدة
    }}>
      {children}
    </WishContext.Provider>
  );
}