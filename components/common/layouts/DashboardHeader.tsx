'use client';
import {toggleSidebar} from '@/redux/slices/layoutSlice';
import {BsLayoutSidebar} from 'react-icons/bs';
import {useDispatch, useSelector} from 'react-redux';
import HeaderBreadcrumb from '../breadcrumb/HeaderBreadcrumb';
export default function DashboardHeader() {
	const dispatch = useDispatch();
	const isSidebarOpen = useSelector((state: any) => state.layout.isSidebarOpen);
	return (
		<div
			className={`bg-primary h-header fixed top-0 border-b border-slate-800 m-auto py-1 px-3 text-white flex items-center z-[1000] ${
				isSidebarOpen ? 'w-calcwidth' : 'w-full'
			}`}
		>
			<div
				className="p-2.5 hover:bg-highlight rounded-full cursor-pointer"
				onClick={() => dispatch(toggleSidebar())}
			>
				<BsLayoutSidebar />
			</div>
			<div className="border-l border-slate-800 ml-2 pl-2 text-sm">
				<HeaderBreadcrumb/>
			</div>
		</div>
	);
}
