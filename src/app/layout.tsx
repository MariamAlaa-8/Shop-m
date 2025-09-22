import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar/Navbar";
import { Toaster } from "react-hot-toast";
import CartContextProvider from "@/components/Context/CartContext";
import Footer from "@/components/ui/Footer/Footer";
import WishContextProvider from "@/components/Contextwish/Contextwish";
import { SessionProvider } from "next-auth/react";
import Provider from "@/components/Provider/Provider";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Shop Mart",
    template: "%s | Shop Mart", 
  },
  description: "Welcome to Shop Mart, your favorite online store.",
  icons: {
    icon: "/images/icon.png", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        
    
          
<Provider> {children}</Provider>
       


      </body>
    </html>
  );
}
