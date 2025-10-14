// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export function middleware(req: NextRequest) {
//   const token = req.cookies.get("session")?.value;

//   const isLoginPage = req.nextUrl.pathname.startsWith("/login");

//   if (!token && !isLoginPage) {
//     const loginUrl = new URL("/login", req.url);
//     return NextResponse.redirect(loginUrl);
//   }

//   // si le user est déjà connecté et va sur /login, on le redirige vers /equipements
//   if (token && isLoginPage) {
//     const dashboardUrl = new URL("/equipements", req.url);
//     return NextResponse.redirect(dashboardUrl);
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/((?!_next|api|static|favicon.ico).*)"],
// };
