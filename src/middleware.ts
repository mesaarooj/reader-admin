import { NextResponse } from "next/server";
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest): Promise<NextResponse> {
  const response = NextResponse.next();
  const authToken=req.cookies.get("authToken")?.value
  const loggedInUserNotAccessPath=
  req.nextUrl.pathname==="/signin" ||
  req.nextUrl.pathname==="/" || req.nextUrl.pathname==="/password-reset"
  if(loggedInUserNotAccessPath){
    // accessing not secured routes
    if(authToken){
      return NextResponse.redirect(new URL('/dashboard',req.url))
    }
  }else{
    // accessing secured routes
    if(!authToken){
      return NextResponse.redirect(new URL('/signin',req.url))
    }else{
     //
    }
  }
  return response;
}

export const config = {
  matcher: [
    "/",
    "/dashboard",
    "/signin",
    "/password-reset",
    "/settings",
    "/profile",
    "/users/:path*",
    "/activity-log",
    "/email-template/:path*",
    "/language/:path*",
    "/bookSetting/books/:path*",
    "/bookSetting/source/:path*",
    "/bookSetting/author/:path*",
    "/bookSetting/publisher/:path*",
    "/bookSetting/category/:path*",
    "/extenta/university/:path*",
    "/extenta/semester/:path*",
    "/extenta/course/:path*",
    "/extenta/extentaBook/:path*",
    "/extenta/exam/:path*",
    "/pages/mission/:path*",
]
}