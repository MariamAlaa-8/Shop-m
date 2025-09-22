'use client'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import React, { useContext } from 'react'
import { Loader2, ShoppingCartIcon, UserIcon, MenuIcon } from "lucide-react"
import { Badge } from "../badge"
import { CartContext } from "@/components/Context/CartContext"
import { signOut, useSession } from "next-auth/react"

export default function Navbar() {
  const { isLoading, cartData } = useContext(CartContext);
  const session =useSession();


  return (
    <>
      <nav className="py-3 bg-gray-200 text-2xl font-semibold sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
          
            <h1>
              <Link href={"/"} className="font-bold outline-0">
                Shop Mart
              </Link>
            </h1>

            
            <div className="hidden md:flex">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/products">Products</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/categories">Categories</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/brands">Brands</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/allorders">Allorders</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                   <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/wishlist">wishlist</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>

          
            <div className="md:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger className="outline-0 cursor-pointer">
                 
                  <MenuIcon className="w-7 h-7" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Menu</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <Link href={"/products"}>
                    <DropdownMenuItem>Products</DropdownMenuItem>
                  </Link>
                  <Link href={"/categories"}>
                    <DropdownMenuItem>Categories</DropdownMenuItem>
                  </Link>
                  <Link href={"/brands"}>
                    <DropdownMenuItem>Brands</DropdownMenuItem>
                  </Link>
                  <Link href={"/allorders"}>
                    <DropdownMenuItem>Allorders</DropdownMenuItem>
                  </Link>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

           
            <div className="flex items-center">
             
             
              <DropdownMenu>
                <DropdownMenuTrigger className="outline-0 cursor-pointer">
                  <UserIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {session.status=='authenticated'?<>
                  <Link href={"/profile"}>
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                  </Link>
                  <DropdownMenuItem onClick={()=>signOut({callbackUrl:'/'})}>Logout</DropdownMenuItem>

                  </>:<>
                  
                  <Link href={"/login"}>
                    <DropdownMenuItem>Login</DropdownMenuItem>
                  </Link>
                  <Link href={"/register"}>
                    <DropdownMenuItem>Register</DropdownMenuItem>
                  </Link></>}
                  
                  
                </DropdownMenuContent>
              </DropdownMenu>


              {session.status=='authenticated'&&<Link href={"/cart"} className="p-3 relative">
                <ShoppingCartIcon />
                <Badge className="size-4 pb-1.5 pt-1 px-1 rounded-full absolute top-0 end-0">
                  <span>
                    {isLoading ? (
                      <Loader2 className="animate-spin size-4" />
                    ) : (
                      cartData?.numOfCartItems
                    )}
                  </span>
                </Badge>
              </Link>}
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}