'use client';
import React from 'react';

interface TabItem {
	icon?: React.ReactNode;
	label: string;
}

interface CustomTabProps {
	activeTab: number;
	setActiveTab: (index: number) => void;
	tabItems: TabItem[];
	icon?: React.ReactNode;
}

const CustomTab: React.FC<CustomTabProps> = ({activeTab, setActiveTab, tabItems, icon}) => {
	return (
		<div className="flex items-center w-max bg-content p-1 rounded-full relative select-none">
			<div className="relative flex gap-2">
				{tabItems?.map((tab, index) => (
					<div
						key={index}
						onClick={() => setActiveTab(index)}
						className={`relative z-10 flex items-center px-3 py-1 gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold  text-white ${
							activeTab === index ? 'bg-primary text-white/100 hover:text-white/100' : ''
						}`}
					>
						{tab?.icon}
						{tab?.label}
					</div>
				))}
			</div>
		</div>
	);
};

export default CustomTab;
