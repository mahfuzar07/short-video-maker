'use client';

// import {auth} from '@/auth.config';
import React from 'react';
import {redirect} from 'next/navigation';
import AppLayoutProviders from './AppLayoutProviders';
import { useSession } from 'next-auth/react';

async function AuthLayoutProviders({children}: {children: React.ReactNode}) {
	const session = useSession();

	console.log(session);

	if (!session) {
		redirect('/signin');
	}
	return <AppLayoutProviders>{children}</AppLayoutProviders>;
}

export default AuthLayoutProviders;
