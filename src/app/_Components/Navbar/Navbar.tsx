"use client"
import { useContext, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation"; 
import logo from "./../../../../public/assets/screens/freshcart-logo.svg"
import { signOut, useSession } from "next-auth/react"
import { Badge } from "@/components/ui/badge"
import { cartContext } from "@/Context/CartContext";

const Navbar = () => {
  const { status } = useSession()
  const { numOfCart } = useContext(cartContext) as { numOfCart: number };
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname(); 

  const linkClasses = (path: string) =>
    `font-medium hover:text-emerald-600 ${pathname === path ? "text-emerald-600" : "text-gray-700"}`;

  return (
    <nav className="bg-slate-200 py-4 shadow-md w-full relative z-50">
      <div className="w-[95%] md:w-[80%] mx-auto flex items-center justify-between">
        <Link href="/" className="flex-shrink-0">
          <Image src={logo} alt="Logo" className="h-8 w-auto" />
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-700 focus:outline-none"
        >
          <i className="fa-solid fa-bars text-2xl"></i>
        </button>

        <div
          className={`${isOpen ? "block" : "hidden"
            } absolute top-16 left-0 w-full bg-slate-200 text-center lg:static lg:flex lg:items-center lg:gap-8 lg:w-auto lg:bg-transparent`}
        >
          <ul className="flex flex-col lg:flex-row gap-6 items-center py-4 lg:py-0 ">
            {status === "authenticated" && (
              <>
                <li>
                  <Link href="/" className={linkClasses("/")}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className={`${linkClasses("/cart")} relative`}>
                    Cart
                    {numOfCart > 0 && (
                      <Badge className="bg-emerald-600 text-white rounded-full px-2 py-0 text-xs absolute -top-[70%]">
                        {numOfCart}
                      </Badge>
                    )}
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className={linkClasses("/wishlist")}>
                    Wish List
                  </Link>
                </li>
                <li>
                  <Link href="/products" className={linkClasses("/products")}>
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="/brands" className={linkClasses("/brands")}>
                    Brands
                  </Link>
                </li>
                <li>
                  <Link href="/categories" className={linkClasses("/categories")}>
                    Categories
                  </Link>
                </li>
                <li>
                  <Link href="/allorders" className={linkClasses("/allorders")}>
                    All Orders
                  </Link>
                </li>
              </>
            )}
            {status === "loading" && <h1>loading</h1>}
          </ul>
          <div className="flex flex-col lg:flex-row items-center gap-4 lg:ml-4 pb-4 lg:pb-0">
            <div className="flex gap-4 text-gray-600">
              <i className="fa-brands fa-instagram hover:text-emerald-600"></i>
              <i className="fa-brands fa-facebook-f hover:text-emerald-600"></i>
              <i className="fa-brands fa-tiktok hover:text-emerald-600"></i>
              <i className="fa-brands fa-twitter hover:text-emerald-600"></i>
              <i className="fa-brands fa-linkedin hover:text-emerald-600"></i>
              <i className="fa-brands fa-youtube hover:text-emerald-600"></i>
            </div>
            {status === "authenticated" && (
              <button
                onClick={() => signOut({ callbackUrl: "/login", })} className="py-1.5 px-4 bg-transparent border-2 border-emerald-600 rounded-lg text-gray-600 hover:bg-emerald-600 hover:text-white text-sm font-medium cursor-pointer">
                Logout
              </button>
            )}
            {status === "unauthenticated" && (
              <div className="flex gap-2">
                <Link href="/register" className={linkClasses("/register") + " py-1.5 px-4 bg-transparent border-2 border-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white text-sm"}>
                  Register
                </Link>
                <Link href="/login" className={linkClasses("/login") + " py-1.5 px-4 bg-transparent border-2 border-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white text-sm"}>
                  LogIn
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
