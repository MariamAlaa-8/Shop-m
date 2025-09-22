"use client"

import Navbar from "@/components/ui/Navbar/Navbar";
import { Toaster } from "react-hot-toast";
import CartContextProvider from "@/components/Context/CartContext";
import Footer from "@/components/ui/Footer/Footer";
import WishContextProvider from "@/components/Contextwish/Contextwish";
import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
export default function Provider( {children}:{children:ReactNode}) {
  return   <SessionProvider> <WishContextProvider> <CartContextProvider>
          <Navbar />
          <div className=" container mx-auto py-4">
            <Toaster />
            {children}
          </div>
          <Footer/>
        </CartContextProvider></WishContextProvider></SessionProvider>
}
