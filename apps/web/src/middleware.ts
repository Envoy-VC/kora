import { type NextRequest, NextResponse } from "next/server";

import { getSessionCookie } from "better-auth/cookies";

const publicRoutes = ["/"];

const signInRoutes = ["/auth"];

const middleware = (request: NextRequest) => {
  const sessionCookie = getSessionCookie(request);
  const isSignInRoute = signInRoutes.includes(request.nextUrl.pathname);
  const isPublicRoute = publicRoutes.includes(request.nextUrl.pathname);

  if (isPublicRoute) {
    return NextResponse.next();
  }

  if (isSignInRoute && !sessionCookie) {
    return NextResponse.next();
  }

  if (!(isSignInRoute || sessionCookie)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (isSignInRoute || request.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
};

export const config = {
  // Run middleware on all routes except static assets and api routes
  matcher: ["/((?!.*\\..*|_next|api/auth).*)", "/", "/trpc(.*)"],
};

// biome-ignore lint/style/noDefaultExport: safe
export default middleware;
