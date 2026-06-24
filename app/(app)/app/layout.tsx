import AppLayoutProviders from '@/providers/AppLayoutProviders';
import AppSessionProviders from '@/providers/AppSessionProviders';
// import AuthLayoutProviders from '@/providers/AuthLayoutProviders';
export default function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<AppSessionProviders>
			<AppLayoutProviders>{children}</AppLayoutProviders>
		</AppSessionProviders>
	);
}
