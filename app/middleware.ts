import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(function (req) {
  const { pathname } = req.nextUrl;
  const token = req.nextauth.token as any;
  if (!token) return NextResponse.redirect(new URL("/login", req.url));

  const roles: string[] = token.roles || [];
  const parishId = token.parishId;
  const outstationId = token.outstationId;

  // Parish dashboard: ParishLeader or Moderator only
  if (pathname.startsWith("/dashboard/parish")) {
    if (!roles.includes("ParishLeader") && !roles.includes("Moderator")) {
      return NextResponse.redirect(new URL("/dashboard/outstation", req.url));
    }
  }

  // Outstation dashboard: Youth, Leader, ParishLeader, Moderator
  if (pathname.startsWith("/dashboard/outstation")) {
    const allowed = ["Youth", "Leader", "ParishLeader", "Moderator"];
    if (!roles.some(r => allowed.includes(r))) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}, {
  callbacks: {
    async jwt({ token, profile }) {
      if (profile) {
        token.roles = profile.roles;
        token.parishId = profile.parishId;
        token.outstationId = profile.outstationId;
      }
      return token;
    }
  }
});

export const config = { matcher: ["/dashboard/:path*"] };
