import { getToken } from "next-auth/jwt";
import { createI18nMiddleware } from "next-international/middleware";
import { NextResponse } from "next/server";

const intlMiddleware = createI18nMiddleware({
	locales: ["us", "sk", "cz"],
	defaultLocale: "sk",
	urlMappingStrategy: "rewrite",
});

export async function middleware(request) {
	const token = await getToken({
		req: request,
		secret: process.env.NEXTAUTH_SECRET,
	});

	if (request.url.includes("admin")) {
		if (!token || token.email !== "miso.krasnansky@gmail.com") {
			return NextResponse.redirect(new URL("/not-found", request.url));
		}
	}

	return intlMiddleware(request);
}
export const config = {
	matcher: ["/((?!api|static|.*\\..*|_next|favicon.ico|robots.txt).*)"],
};
