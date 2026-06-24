import React, {useState, useEffect} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {Breadcrumb} from 'antd';

// Type definitions for breadcrumb items
interface BreadcrumbItem {
	title: string | null;
	href?: string | null;
}

export default function HeaderBreadcrumb(): JSX.Element {
	const router = useRouter();
	const pathname = usePathname();
	const [breadcrumbItems, setBreadcrumbItems] = useState<BreadcrumbItem[]>([]);

	useEffect(() => {
		const segments = pathname.split('/').filter((segment) => segment !== '');

		const breadcrumbItems: BreadcrumbItem[] = [
			{
				title: 'Dashboard',
				href: segments.includes('dashboard') ? null : `/app/dashboard`,
			},
		];

		if (segments.length > 0) {
			const lastSegment = segments[segments.length - 1];
			breadcrumbItems.push({
				title: lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1).replace(/-/g, ' '),
				href: null,
			});
		}

		setBreadcrumbItems(breadcrumbItems);
	}, [router, pathname]);

	return (
		<div className="text-white">
			<Breadcrumb separator=">">
				{breadcrumbItems.map((item, index) => (
					<Breadcrumb.Item key={index}>
						{item.href ? (
							<a className="text-white" href={item.href}>
								{item.title}
							</a>
						) : (
							<span>{item.title}</span>
						)}
					</Breadcrumb.Item>
				))}
			</Breadcrumb>
		</div>
	);
}
