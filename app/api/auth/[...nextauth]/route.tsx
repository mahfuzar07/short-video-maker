// import NextAuth, {NextAuthOptions} from 'next-auth';
// import GoogleProvider from 'next-auth/providers/google';
// import {PrismaAdapter} from '@next-auth/prisma-adapter';
// import prisma from '@/lib/prisma';

// export const authOptions: NextAuthOptions = {
// 	pages: {
// 		signIn: '/signin',
// 	},
// 	providers: [
// 		GoogleProvider({
// 			clientId: process.env.GOOGLE_CLIENT_ID as string,
// 			clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
// 		}),
// 	],

// 	// callbacks: {
// 	// 	authorized({auth, request: {nextUrl}}) {
// 	// 		const isLoggedIn = !!auth?.user;
// 	// 		const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
// 	// 		if (isOnDashboard) {
// 	// 			if (isLoggedIn) return true;
// 	// 			return false; // Redirect unauthenticated users to login page
// 	// 		} else if (isLoggedIn) {
// 	// 			return Response.redirect(new URL('/dashboard', nextUrl));
// 	// 		}
// 	// 		return true;
// 	// 	},
// 	// },
// 	adapter: PrismaAdapter(prisma),
// 	secret: process.env.NEXTAUTH_SECRET as string,
// };

// const handlers = NextAuth(authOptions);

// // export {handler as GET, handler as POST};
// // export const {handlers, auth, signIn, signOut} = NextAuth(authOptions);

import {handlers} from '@/auth.config';

export const {GET, POST} = handlers;
