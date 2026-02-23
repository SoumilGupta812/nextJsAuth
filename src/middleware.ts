import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const currentPath = request.nextUrl.pathname;
  const publicPaths =
    currentPath === "/login" ||
    currentPath === "/signup" ||
    currentPath === "/verifyemail";
  // If user is authenticated and tries to access login or signup page, redirect to home
  if (token && publicPaths) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  if (!token && !publicPaths) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ["/", "/login", "/signup", "/verifyemail", "/profile(.*)"],
};
