import {SessionProvider} from 'next-auth/react';

export default function AppSessionProviders({
	children,
	// session,
}: {
	children: React.ReactNode;
	// session: any;
}) {
	return <SessionProvider>{children}</SessionProvider>;
}
