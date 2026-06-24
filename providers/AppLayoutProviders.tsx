'use client';
import {useSelector} from 'react-redux';
import DrawerWrapper from '@/components/common/drawer/DrawerWrapper';
import DashboardHeader from '@/components/common/layouts/DashboardHeader';
import DashboardSidebar from '@/components/common/layouts/DashboardSidebar';
import ModalWrapper from '@/components/common/modal/ModalWrapper';
import {motion} from 'framer-motion';
// import {useSession} from 'next-auth/react';
// import {redirect} from 'next/navigation';
// import { auth } from '@/auth.config';

export default function AppLayoutProviders({children}: {children: React.ReactNode}) {
	const isSidebarOpen = useSelector((state: any) => state.layout.isSidebarOpen);

	return (
		<main className="relative flex">
			<DashboardSidebar />
			<motion.div
				initial={false}
				animate={{
					marginLeft: isSidebarOpen ? 220 : 0,
					width: isSidebarOpen ? 'w-calcwidth' : '100%',
				}}
				transition={{duration: 0.3}}
				className="h-full flex-grow  text-white"
			>
				<DashboardHeader />
				<div
					className="h-calcContent relative w-full scroll_bar overflow-y-scroll"
					style={{marginTop: '60px'}}
				>
					<div className="bg_app"></div>
					<div className="container mx-auto h-full w-full z-[100] bg-slate-100/10">{children}</div>
				</div>
			</motion.div>
			<ModalWrapper />
			<DrawerWrapper />
		</main>
	);
}
