import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import {PrismaAdapter} from '@auth/prisma-adapter';
import {prisma} from '@/lib/prisma';

// const authOptions = ;

export const {handlers, auth, signIn, signOut} = NextAuth({
	adapter: PrismaAdapter(prisma),
	pages: {
		signIn: '/signin',
	},
	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID as string,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
		}),
	],
	secret: process.env.NEXTAUTH_SECRET as string,
	session: {strategy: 'jwt'},
	callbacks: {
		async session({session, token, user}) {
			// console.log(token);

			session.user.id = String(token.sub);
			return session;
		},
		async redirect({url, baseUrl}) {
			// Allows relative callback URLs
			if (url.startsWith('/')) return `${baseUrl}${url}`;
			// Allows callback URLs on the same origin
			else if (new URL(url).origin === baseUrl) return url;
			return baseUrl;
		},
	},
});

// export {handler as GET, handler as POST};
// export const {handlers, auth, signIn, signOut} = NextAuth(authOptions);
