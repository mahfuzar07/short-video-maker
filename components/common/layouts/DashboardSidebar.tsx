'use client';
import React, {useState} from 'react';
import {Button, Avatar, Drawer, Divider, Tooltip, Popover} from 'antd';
import {UserOutlined} from '@ant-design/icons';
import {motion} from 'framer-motion';
import Link from 'next/link';
import {AiOutlineHome} from 'react-icons/ai';
import {MdOutlineSettings, MdOutlineLogout} from 'react-icons/md';
import {GiClapperboard} from 'react-icons/gi';
import {RiRobot2Line} from 'react-icons/ri';
import {FaChevronRight, FaPlus} from 'react-icons/fa';
import {FaLink} from 'react-icons/fa6';
import {useSelector} from 'react-redux';
import {HiMiniChevronUpDown} from 'react-icons/hi2';
import {IoSparkles} from 'react-icons/io5';
import {signOut, useSession} from 'next-auth/react';

interface NavItem {
	key: string;
	title: string;
	url?: string;
	icon?: React.ReactNode;
}

interface DropdownProps {
	title: string;
	items: NavItem[];
	isOpen: boolean;
	toggle: () => void;
}

const SidebarItem: React.FC<{
	icon: React.ReactNode;
	title: string;
	url?: string;
}> = ({icon, title, url}) => (
	<Link
		href={url || '#'}
		className="flex gap-2 items-center rounded-full cursor-pointer text-sm py-1.5 px-2 font-medium hover:bg-highlight mt-1"
	>
		{icon}
		<span>{title}</span>
	</Link>
);

const Dropdown: React.FC<DropdownProps> = ({title, items, isOpen, toggle}) => {
	const dropdownVariants = {
		hidden: {height: 0, opacity: 0},
		visible: {height: 'auto', opacity: 1},
	};

	return (
		<div>
			<div
				className="flex items-center justify-between gap-2 rounded-full cursor-pointer text-sm py-1.5 px-2 font-medium hover:bg-highlight"
				onClick={toggle}
			>
				<div className="flex items-center gap-2">
					<MdOutlineSettings size={16} />
					<span>{title}</span>
				</div>
				<FaChevronRight
					size={12}
					className={`text-slate-300 transition-transform ${isOpen ? 'rotate-90' : ''}`}
				/>
			</div>
			<motion.div
				initial="hidden"
				animate={isOpen ? 'visible' : 'hidden'}
				variants={dropdownVariants}
				transition={{duration: 0.3}}
				className="overflow-hidden ml-[15px] border-l border-slate-700"
			>
				{items.map((item) => (
					<Link
						key={item.key}
						href={item.url || '#'}
						className="flex items-center justify-between gap-2 rounded-full cursor-pointer text-sm py-1.5 px-2 font-medium hover:bg-highlight mt-1"
					>
						{item.title}
					</Link>
				))}
			</motion.div>
		</div>
	);
};

export default function DashboardSidebar() {
	const isSidebarOpen = useSelector((state: any) => state.layout.isSidebarOpen);
	const [dropdownOpen, setDropdownOpen] = useState(false);
	const {data: session} = useSession();

	// console.log('session====>', session);

	const settingsItems: NavItem[] = [
		{key: 'general', title: 'General', url: '/app/settings/general'},
		{key: 'audit', title: 'Social accounts', url: '/app/settings/audit-logs'},
	];

	const handleSignOut = async (e) => {
		// 'use server';
		e.preventDefault();
		await signOut({redirectTo: "/signin"});
	};

	const UserContent = (
		<div>
			<div className="flex items-center justify-between gap-2 w-full select-none cursor-pointer p-2">
				{session && (
					<div className="flex items-center gap-1 overflow-hidden">
						<Avatar
							className="conversation-avatar flex-shrink-0"
							size={32}
							src={session?.user?.picture || <UserOutlined />}
						/>
						<div className="flex flex-col text-sm overflow-hidden">
							<p className="m-0 font-semibold leading-4 line-clamp-1 text-white">
								{session?.user?.name || 'Guest'}
							</p>
							<span className="text-[11px] font-normal text-slate-400 line-clamp-1">
								{session?.user?.email || 'guest@example.com'}
							</span>
						</div>
					</div>
				)}

				<div className="flex items-center space-x-1">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="12"
						height="12"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						className="lucide lucide-coins text-purple-500"
					>
						<circle cx="8" cy="8" r="6"></circle>
						<path d="M18.09 10.37A6 6 0 1 1 10.34 18"></path>
						<path d="M7 6h1v4"></path>
						<path d="m16.71 13.88.7.71-2.82 2.82"></path>
					</svg>
					<span className="text-xs font-semibold text-gray-800 dark:text-white">1</span>
				</div>
			</div>
			<div>
				<div className=" border-t border-slate-800 mt-1 pt-1">
					<Link
						href="#"
						className="flex gap-2 items-center rounded-full cursor-pointer text-sm py-1.5 px-2 font-medium hover:bg-highlight text-white mx-2"
					>
						<IoSparkles size={14} />
						<span>Upgrade to Pro</span>
					</Link>
				</div>

				<div className="border-t border-slate-800 mt-1 py-1" onClick={handleSignOut}>
					<Link
						href="#"
						className="flex gap-2 items-center rounded-full cursor-pointer text-sm py-1.5 px-2 font-medium hover:bg-highlight text-white mx-2"
					>
						<MdOutlineLogout size={14} />
						<span>Log Out</span>
					</Link>
				</div>
			</div>
		</div>
	);

	return (
		<motion.div
			initial={false}
			animate={{x: isSidebarOpen ? 0 : '-100%'}}
			transition={{duration: 0.3}}
			className="h-screen fixed left-0 top-0 flex flex-col bg-primary text-white w-sidebar border-r border-slate-800"
		>
			<div className="h-header flex items-center justify-center text-lg font-bold cursor-pointer px-2">
				Story Short
			</div>
			<div className="h-calcContent">
				<div className="h-[50%] scroll_bar overflow-y-scroll p-2">
					<div>
						<SidebarItem
							icon={<AiOutlineHome size={16} />}
							title="Dashboard"
							url="/app/dashboard"
						/>

						<SidebarItem icon={<GiClapperboard size={16} />} title="Videos" url="/app/videos" />
						<SidebarItem
							icon={<FaLink size={16} />}
							title="Link to Video"
							url="/app/link-to-video"
						/>

						<SidebarItem icon={<RiRobot2Line size={16} />} title="Series" url="/app/series" />
					</div>
					<div className="mt-5">
						<h6 className="text-xs text-slate-400 px-2 mb-3">Settings</h6>
						<Dropdown
							title="Settings"
							items={settingsItems}
							isOpen={dropdownOpen}
							toggle={() => setDropdownOpen((prev) => !prev)}
						/>

						<SidebarItem icon={<RiRobot2Line size={16} />} title="Affiliates" url="/app/series" />
					</div>
					<div className="mt-12 mx-2">
						<Link href="/app/create">
							<button className="w-full text-center outline-none flex items-center justify-center gap-2 mx-auto px-2 py-2 text-xs bg-content border border-slate-800 text-slate-100 font-semibold rounded-full">
								<FaPlus /> <span>Cretae Video</span>
							</button>
						</Link>
					</div>
				</div>
				<div className="h-[50%] p-2 flex flex-col items-end gap-3 justify-end">
					<div className="bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-pink-500/10 dark:from-violet-500/20 dark:via-purple-500/20 dark:to-pink-500/20 rounded-lg p-4 my-4 group-data-[collapsible=icon]:hidden">
						<div className="flex items-center justify-between mb-3">
							<div className="flex items-center space-x-2">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="20"
									height="20"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="lucide lucide-coins text-purple-500"
								>
									<circle cx="8" cy="8" r="6"></circle>
									<path d="M18.09 10.37A6 6 0 1 1 10.34 18"></path>
									<path d="M7 6h1v4"></path>
									<path d="m16.71 13.88.7.71-2.82 2.82"></path>
								</svg>
								<span className="text-xl font-bold text-gray-800 dark:text-white">1</span>
							</div>
							<span className="text-xs bg-purple-500 hover:bg-purple-600 text-white px-2 py-1 rounded-full font-medium">
								Free
							</span>
						</div>
						<p className="text-xs text-gray-600 dark:text-gray-400 mb-3">Credits available</p>
						<div className="space-y-2">
							<p className="text-sm text-gray-700 dark:text-gray-300">
								Need more? Upgrade your plan
							</p>
							<a className="block" href="/upgrade">
								<button className="w-full bg-purple-500 hover:bg-purple-600 hover:from-purple-600 hover:to-pink-600 text-white text-sm font-medium py-2 px-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50">
									Upgrade now
								</button>
							</a>
						</div>
					</div>

					<Popover arrow={false} content={UserContent} trigger="click">
						{session && (
							<div className="flex items-center justify-between gap-2 w-full select-none cursor-pointer">
								<div className="flex items-center gap-1 overflow-hidden">
									<Avatar
										className="conversation-avatar flex-shrink-0"
										size={32}
										src={session?.user?.picture || <UserOutlined />}
									/>
									<div className="flex flex-col text-xs overflow-hidden">
										<p className="m-0 font-semibold leading-4 line-clamp-1">
											{session?.user?.name || 'Guest'}
										</p>
										<span className="text-[11px] font-normal text-slate-400 line-clamp-1">
											{session?.user?.email || 'guest@example.com'}
										</span>
									</div>
								</div>
								<HiMiniChevronUpDown className="text-slate-400 text-sm flex-shrink-0" />
							</div>
						)}
					</Popover>
				</div>
			</div>
		</motion.div>
	);
}
