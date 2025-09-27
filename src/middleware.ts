import { getToken } from "next-auth/jwt"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  const cookieName = process.env.NODE_ENV == 'production'?"__Secure-next-auth.session-token":"next-auth.session-token"
  const token = await getToken({ req: request, cookieName })
  // console.log(token)
  
  const { pathname } = request.nextUrl

  const authPages = ["/login", "/register"]

  const protectedRoutes = ["/cart", "/wishlist", "/orders", "/checkout", "/payment", "/allorders"]

  if (!token && protectedRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  if (token && authPages.includes(pathname)) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/cart/:path*", 
    "/wishlist/:path*", 
    "/orders/:path*", 
    "/checkout/:path*", 
    "/login", 
    "/register",
    "/payment",
    "/allorders"
  ],
}
